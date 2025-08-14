from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.restaurants import restaurants
from models.commandes import commandes
from models.livraisons import livraisons  # import de la table livraison
from models.plats import plats
from models.factures import factures
from sqlalchemy import select
from datetime import date, datetime
import json
import asyncio
import asyncpg
from typing import Dict , List
from .info_bd import connexion_a_ma_bd

router = APIRouter(prefix="/information_du_tableau_des_statistiques", tags=["information_du_tableau_des_statistiques"])

# Dictionnaire pour garder une référence aux WebSockets actives par restaurant
active_websockets: Dict[int, List[WebSocket]] = {}

async def listen_to_postgres(stop_event: asyncio.Event):
    # Se connecter à PostgreSQL
    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd
    print("Listener PostgreSQL activé sur 'nouvelle_commande' pour les statistiques")
    # S'abonner aux notifications
    await conn.add_listener('nouvelle_commande', verifie_la_notification)
    try:
        # Bloquer jusqu'à la demande d'arrêt
        await stop_event.wait()
    finally:
        print("Arrêt du listener PostgreSQL pour cette connexion  pour les statistiques")
        await conn.close()

async def listen_acceptation_to_postgres(stop_event: asyncio.Event):
    # Se connecter à PostgreSQL
    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd

    print("Listener PostgreSQL activé sur update_acceptation  pour les statistiques")

    # s' abonner aux notifications
    await conn.add_listener('update_acceptation',update_acceptation)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()

    finally:
        print("Arret du listener PostgreSQL pour cette update_acceptation  pour les statistiques")
        await conn.close()

async def listen_annulation_to_postgres(stop_event: asyncio.Event):
    # se connecter à PostgreSQL
    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd


    print("Listener PostgreSQL activé sur update_annulation  pour les statistiques")

    # s abonner aux notifications
    await conn.add_listener('update_annulation',update_annulation)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()
    finally:
        print("Arret du listener pour cette update_annulation  pour les statistiques")
        await conn.close()


async def update_annulation(conn,pid,channel,payload):
    print(f"Notification reçue - PID : {pid}, Channel: {channel}")
    try:
        data = json.loads(payload) # je récupère les données renvoyés par ma notification et je les convertis en tableau python
        chaine_d_annulation = data.get("annulation") # je récupère la chaine qui contient les différents restaurants qui ont accepté la commande
        # Séparer par '/' (si c'est le séparateur entre acceptations)
        entries = chaine_d_annulation.split("/")
        liste_de_chaque_annulation = [e.strip() for e in entries if e.strip()]
        
        # Extraire les identifiants de restaurant
        restaurants_concernes = {
            int(part.split("|")[0].strip())
            for part in liste_de_chaque_annulation
            if "|" in part and part.split("|")[0].strip().isdigit()
        }

        # Extraction de l ID restaurant  1 | 2025-04-12 13:43 / 2 | 2025-04-12 13:45 / 
        for rest_id in restaurants_concernes :

            for ws in active_websockets.get(rest_id, []):
                try :
                    db = AsyncSessionLocal()
                    stats = await calculer_toutes_les_stats(db, rest_id)
                    await ws.send_text(json.dumps({"status": "update", **stats}))
                    await db.close()
                except : 
                    pass # gérer les erreurs si ws est déconnectée
    except Exception as e :
        print(f"Erreur dans update annulation : {e}")


async def update_acceptation(conn,pid,channel,payload):
    print(f"Notification reçue - PID : {pid}, Channel: {channel}")
    try:
        data = json.loads(payload) # je récupère les données renvoyés par ma notification et je les convertis en tableau python
        chaine_d_acceptation = data.get("acceptation") # je récupère la chaine qui contient les différents restaurants qui ont accepté la commande
        # Séparer par '/' (si c'est le séparateur entre acceptations)
        entries = chaine_d_acceptation.split("/")
        liste_de_chaque_acceptation = [e.strip() for e in entries if e.strip()]
        
        # Extraire les identifiants de restaurant
        restaurants_concernes = {
            int(part.split("|")[0].strip())
            for part in liste_de_chaque_acceptation
            if "|" in part and part.split("|")[0].strip().isdigit()
        }

        # Extraction de l ID restaurant  1 | 2025-04-12 13:43 / 2 | 2025-04-12 13:45 / 
        for rest_id in restaurants_concernes :

            for ws in active_websockets.get(rest_id, []):
                try :
                    db = AsyncSessionLocal()
                    stats = await calculer_toutes_les_stats(db, rest_id)
                    await ws.send_text(json.dumps({"status": "update", **stats}))
                    await db.close()
                except : 
                    pass # gérer les erreurs si ws est déconnectée
    except Exception as e :
        print(f"Erreur dans update acceptation : {e}")



async def calculer_total_commandes(db: AsyncSession, identifiant_du_restaurant: int) -> int:

    # 1. Charger toutes les commandes
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    
    # 2. Récupérer les ids des plats du restaurant
    result = await db.execute(select(plats.id).where(plats.id_du_restaurant == identifiant_du_restaurant))
    ids_plats_du_restaurant = set(str(id) for id in result.scalars().all())

    total_commandes = 0

    commandes_de_ce_restaurant = []

    for commande in toutes_les_commandes:
        parties = commande.id.strip("/").split('/')
        restaurants_concernes = {int(p.split("-")[1]) for p in parties if p and p.split("-")[1].isdigit()}
        for rest_id in restaurants_concernes:
            if rest_id == identifiant_du_restaurant :
                commandes_de_ce_restaurant.append(commande)

    # 4. Parcourir chaque commande et voir si au moins un plat correspond
    for commande in  commandes_de_ce_restaurant:
        try:
            plats_str = commande.plat.strip().split("/")  # format id:quantité
            for plat_info in plats_str:
                id_plat = plat_info.split(":")[0].strip()
                if id_plat in ids_plats_du_restaurant:
                    total_commandes += 1
                    break  # on compte cette commande une seule fois
        except Exception as e:
            print(f"Erreur de traitement du champ plat: {commande.plat} - {e}")

    # print("Total final :", total_commandes)
    return total_commandes





async def calculer_commandes_validees(db: AsyncSession , identifiant_du_restaurant : int) -> int:

    # 1. Charger toutes les commandes
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    total_commandes_valider = 0

    commandes_de_ce_restaurant = []

    for commande in toutes_les_commandes:
        parties = commande.id.strip("/").split('/')
        restaurants_concernes = {int(p.split("-")[1]) for p in parties if p and p.split("-")[1].isdigit()}
        for rest_id in restaurants_concernes:
            if rest_id == identifiant_du_restaurant :
                commandes_de_ce_restaurant.append(commande)

    # 4. Parcourir chaque commande et voir si au moins un plat correspond
    for commande in commandes_de_ce_restaurant:
        try:
            plat_accepter_str = commande.acceptation.strip().split("/")  # format id:quantité
            for plat_info in plat_accepter_str:
                id_du_restaurant_accepteur = plat_info.split("|")[0].strip()
                if id_du_restaurant_accepteur == str(identifiant_du_restaurant):
                    total_commandes_valider += 1
                    print(commande.id)
                    print("total_commandes_valider",total_commandes_valider)

                    break  # on compte cette commande une seule fois
        except Exception as e:
           # print(f"Erreur de traitement du champ plat: {commande.plat} - {e}")
           pass

    print("Total Des Commandes validées :", total_commandes_valider)
    return total_commandes_valider

async def calculer_commandes_refusees(db: AsyncSession , identifiant_du_restaurant : int) -> int:
   
    # 1. Charger toutes les commandes
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    
    total_commandes_annuler = 0

    commandes_de_ce_restaurant = []

    for commande in toutes_les_commandes:
        parties = commande.id.strip("/").split('/')
        restaurants_concernes = {int(p.split("-")[1]) for p in parties if p and p.split("-")[1].isdigit()}
        for rest_id in restaurants_concernes:
            if rest_id == identifiant_du_restaurant :
                commandes_de_ce_restaurant.append(commande)



    # 4. Parcourir chaque commande et voir si au moins un plat correspond
    for commande in commandes_de_ce_restaurant:
    
        try:
            plat_refuser_str = commande.annulation.strip().split("/")  # format id:quantité
            for plat_info in plat_refuser_str:
                id_du_restaurant_refuseur = plat_info.split("|")[0].strip()
                if id_du_restaurant_refuseur == str(identifiant_du_restaurant):
                    total_commandes_annuler += 1
                    print(commande.id)
                    print("total_commandes_annuler",total_commandes_annuler)
                    break  # on compte cette commande une seule fois
        except Exception as e:
           # print(f"Erreur de traitement du champ plat: {commande.plat} - {e}")
           pass

    # print("Total Des Commandes Refusées :",  total_commandes_annuler)
    return  total_commandes_annuler



async def calculer_toutes_les_stats(db: AsyncSession, restaurant_id: int) -> dict:

    info_plats = await trouve_info_plats(db,restaurant_id)

    return {
        "total_de_commande": await calculer_total_commandes(db, restaurant_id),
        "total_commandes_valider": await calculer_commandes_validees(db, restaurant_id),
        "total_commandes_refuser": await calculer_commandes_refusees(db, restaurant_id),
        **info_plats ,
      
    }


async def trouve_info_plats( db: AsyncSession, rest_id: int) -> dict:
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    commandes_du_restaurant = []
    for commande in toutes_les_commandes:
       chaine_d_acception = commande.acceptation

       if chaine_d_acception is not None and chaine_d_acception != "":
            liste_d_acceptation = chaine_d_acception.strip("/").split("/")
            for chaque_acceptation in liste_d_acceptation:
                id_str = chaque_acceptation.strip().split("|")[0].strip()
                if id_str.isdigit():  # Vérifie que c'est un nombre entier positif
                    resto_accepteur = int(id_str)
                    if resto_accepteur == rest_id:
                        commandes_du_restaurant.append(commande)
                        break

    # pour calculer les plats vendu et l argent gagné il faut calculer ça en fonction des commandes acceptés et non en fonction des commandes annulées
    nombre_de_plat_de_toutes_les_commandes = 0 # j initialise mon nombre total de plats de toutes les commandes de ce restaurant
    argent_total_gagne = 0 # j initialise ma variable me permettant de savoir combien ce restaurant gagne sur chacune des commandes
    for index_de_la_commande, commande in enumerate(commandes_du_restaurant):
        liste_de_sous = commande.id.strip("/").split("/")
        for index_de_la_sous_commande, sous_commande in enumerate(liste_de_sous):
            if sous_commande.strip()[-1] != str(rest_id):
                continue

            # Récupération de la facture
            result_facture = await db.execute(
                select(factures).where(factures.id_de_la_commande == commande.id)
            )
            information_de_la_facture = result_facture.scalars().first()
            liste_prix = information_de_la_facture.prix_total.strip("/").split("/")
            prix_total_de_ma_sous_commande = liste_prix[index_de_la_sous_commande]
            argent_total_gagne += int(prix_total_de_ma_sous_commande)

            # Plats
            liste_plats = commande.plat.strip("/").split("/")
            liste_info_des_plats = []
            nbre_total_de_plat = 0
            for plat in liste_plats:
                id_plat, quantite = map(int, plat.split(':'))
                result_resto = await db.execute( select(plats.id_du_restaurant).where(plats.id == id_plat))
                if result_resto.scalars().first() != rest_id:
                    continue
                nbre_total_de_plat += quantite
               
            nombre_de_plat_de_toutes_les_commandes += nbre_total_de_plat
           

        
    return { "total_de_plat_vendu":nombre_de_plat_de_toutes_les_commandes ,"total_d_argent":argent_total_gagne}

# Handler de notification PostgreSQL
async def verifie_la_notification(conn, pid, channel, payload):
    print(f"Notification reçue - PID: {pid}, Channel: {channel}")
    try:
        data = json.loads(payload)
        id_de_commande = data.get("id")
        # Extraction de l'ID restaurant
        parties = id_de_commande.split('/')
        restaurants_concernes = {int(p.split("-")[1]) for p in parties if p and p.split("-")[1].isdigit()}
        for rest_id in restaurants_concernes:
          
          for ws in active_websockets.get(rest_id, []):
            try:
                db = AsyncSessionLocal()
                stats = await calculer_toutes_les_stats(db, rest_id)
                await ws.send_text(json.dumps({"status": "update", **stats}))
                await db.close()
            except:
                pass  # gérer erreurs si ws est déconnectée

    except Exception as e:
        print(f"Erreur dans verifie_la_notification: {e}")

@router.websocket("/recherche")
async def websocket_recherche_tableau_de_bord(websocket: WebSocket):
    await websocket.accept()
    db: AsyncSession = AsyncSessionLocal()
    stop_event = asyncio.Event()
    listener_task = None
    listener_task_update_acceptation = None
    listener_task_update_annulation = None
   
    try:
        data = await websocket.receive_text()
        contenu = json.loads(data)
        if contenu.get("type") != "recherche_des_statistiques":
            await websocket.close()
            return

        rest_id = int(contenu.get("identifiant_du_restaurant"))
        
        active_websockets.setdefault(rest_id,[]).append(websocket)

        # Envoi initial des stats
        stats = await calculer_toutes_les_stats(db, rest_id)
        await websocket.send_text(json.dumps({
            "status": "success",
            "action": "affichage",
            **stats
        }))

        # Démarrer le listener PostgreSQL pour cette connexion
        listener_task = asyncio.create_task(listen_to_postgres(stop_event))
        listener_task_update_acceptation = asyncio.create_task(listen_acceptation_to_postgres(stop_event))
        listener_task_update_annulation = asyncio.create_task(listen_annulation_to_postgres(stop_event))
       
        # Boucle pour garder la connexion ouverte
        while True:
            try:
                await websocket.receive_text()
            except WebSocketDisconnect:
                break
            await asyncio.sleep(0.1)

    except Exception as e:
        print(f"Erreur WebSocket: {e}")
    finally:
        
        stop_event.set()
        if listener_task:
            await listener_task
        if listener_task_update_acceptation :
            await listener_task_update_acceptation
        if listener_task_update_annulation :
            await listener_task_update_annulation
        
        if rest_id in active_websockets:
            active_websockets[rest_id].remove(websocket)
            if not active_websockets[rest_id]:
                del active_websockets[rest_id]  # nettoyage
        

        await db.close()
