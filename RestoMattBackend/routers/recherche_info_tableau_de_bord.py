from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.restaurants import restaurants
from models.commandes import commandes
from models.livraisons import livraisons  # import de la table livraison
from models.plats import plats
from sqlalchemy import select
from datetime import date, datetime
import json
import asyncio
import asyncpg
from typing import Dict , List

router = APIRouter(prefix="/information_du_tableau_de_bord", tags=["information_du_tableau_de_bord"])

# Dictionnaire pour garder une référence aux WebSockets actives par restaurant
active_websockets: Dict[int, List[WebSocket]] = {}

async def listen_to_postgres(stop_event: asyncio.Event):
    # Se connecter à PostgreSQL
    conn = await asyncpg.connect(
        user='postgres',
        password='-iNVENTEURC1',
        database='MATT_RESEAU_SOCIAL',
        host='10.98.202.191',
        port=5432
    )
    print("Listener PostgreSQL activé sur 'nouvelle_commande'")
    # S'abonner aux notifications
    await conn.add_listener('nouvelle_commande', verifie_la_notification)
    try:
        # Bloquer jusqu'à la demande d'arrêt
        await stop_event.wait()
    finally:
        print("Arrêt du listener PostgreSQL pour cette connexion")
        await conn.close()

async def listen_acceptation_to_postgres(stop_event: asyncio.Event):
    # Se connecter à PostgreSQL
    conn = await asyncpg.connect(
        user = 'postgres' ,
        password = '-iNVENTEURC1' ,
        database='MATT_RESEAU_SOCIAL' ,
        host='10.98.202.191' ,
        port = 5432
    )

    print("Listener PostgreSQL activé sur update_acceptation ")

    # s' abonner aux notifications
    await conn.add_listener('update_acceptation',update_acceptation)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()

    finally:
        print("Arret du listener PostgreSQL pour cette update_acceptation")
        await conn.close()

async def listen_annulation_to_postgres(stop_event: asyncio.Event):
    # se connecter à PostgreSQL
    conn = await asyncpg.connect(
        user = 'postgres' ,
        password = '-iNVENTEURC1' ,
        database  = 'MATT_RESEAU_SOCIAL' ,
        host = '10.98.202.191' ,
        port = 5432
    )

    print("Listener PostgreSQL activé sur update_annulation")

    # s abonner aux notifications
    await conn.add_listener('update_annulation',update_annulation)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()
    finally:
        print("Arret du listener pour cette update_annulation")
        await conn.close()

async def listen_livraison_to_postgres(stop_event: asyncio.Event):
    # se connecter à PostgreSQL
    conn = await asyncpg.connect(
        user = 'postgres' ,
        password = '-iNVENTEURC1' ,
        database  = 'MATT_RESEAU_SOCIAL' ,
        host = '10.98.202.191' ,
        port = 5432
    )

    print("Listener PostgreSQL activé sur l émission d une livraison")


    # s abonner aux notifications
    await conn.add_listener('nouvelle_livraison',emission_livraison)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()
    finally:
        print("Arret du listener pour l émission d une livraison")
        await conn.close()

async def listen_livraison_date_de_livraison_to_postgres(stop_event: asyncio.Event):
    # se connecter à PostgreSQL
    conn = await asyncpg.connect(
        user = 'postgres' ,
        password = '-iNVENTEURC1' ,
        database  = 'MATT_RESEAU_SOCIAL' ,
        host = '10.98.202.191' ,
        port = 5432
    )

    print("Listener PostgreSQL activé sur les dates de livraison")


    # s abonner aux notifications
    await conn.add_listener('update_date_de_livraison',emission_livraison)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()
    finally:
        print("Arret du listener pour les dates de livraison")
        await conn.close()


async def listen_livraison_date_de_recuperation_de_la_commande_au_restau_to_postgres(stop_event: asyncio.Event):
    # se connecter à PostgreSQL
    conn = await asyncpg.connect(
        user = 'postgres' ,
        password = '-iNVENTEURC1' ,
        database  = 'MATT_RESEAU_SOCIAL' ,
        host = '10.98.202.191' ,
        port = 5432
    )

    print("Listener PostgreSQL activé sur les dates de récuperation de la commande au restaurant")


    # s abonner aux notifications
    await conn.add_listener('update_date_de_recuperation_de_la_commande_au_restau',emission_livraison)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()
    finally:
        print("Arret du listener pour les dates de récuperation de la commande au restaurant")
        await conn.close()




async def emission_livraison(conn,pid,channel,payload):
    print(f"Notification reçue - PID : {pid}, Channel: {channel}")
    try:
        data = json.loads(payload) # je récupère les données renvoyés par ma notification et je les convertis en tableau python
        id_de_la_redistribution = data.get("id_de_la_redistribution") # je récupère la chaine qui contient les différents restaurants qui ont accepté la commande
        # Séparer par '/' (si c'est le séparateur entre acceptations)
      
        # Extraire les identifiants de restaurant
        rest_id = id_de_la_redistribution[-1] 
        # ensuite vu que j ai extrait un caractère d une chaine je le convertis en entier
        rest_id = int(rest_id)
        
        for ws in active_websockets.get(rest_id, []):
            try :
                db = AsyncSessionLocal()
                stats = await calculer_toutes_les_stats(db, rest_id)
                await ws.send_text(json.dumps({"status": "update", **stats}))
                await db.close()
            except : 
                pass # gérer les erreurs si ws est déconnectée
    except Exception as e :
        print(f"Erreur dans l émission d une livraison : {e}")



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



async def calculer_total_commandes_du_jour(db: AsyncSession, identifiant_du_restaurant: int) -> int:
    aujourdhui = date.today()

    # 1. Charger toutes les commandes
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    # 2. Filtrer les commandes du jour
    commandes_du_jour = []
    for commande in toutes_les_commandes:
        try:
            date_de_commande = datetime.strptime(commande.date.strip(), "%Y-%m-%d %H:%M").date()
            if date_de_commande == aujourdhui:
                commandes_du_jour.append(commande)
        except Exception as e:
            print(f"Erreur de parsing: {commande.date} - {e}")

    # 3. Récupérer les ids des plats du restaurant
    result = await db.execute(select(plats.id).where(plats.id_du_restaurant == identifiant_du_restaurant))
    ids_plats_du_restaurant = set(str(id) for id in result.scalars().all())

    total_commandes = 0

    # 4. Parcourir chaque commande et voir si au moins un plat correspond
    for commande in commandes_du_jour:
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





async def calculer_commandes_validees_du_jour(db: AsyncSession , identifiant_du_restaurant : int) -> int:
   
    aujourdhui = date.today()

    # 1. Charger toutes les commandes
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    # 2. Filtrer les commandes du jour
    commandes_du_jour = []
    for commande in toutes_les_commandes:
        try:
            date_de_commande = datetime.strptime(commande.date.strip(), "%Y-%m-%d %H:%M").date()
            if date_de_commande == aujourdhui:
                commandes_du_jour.append(commande)
        except Exception as e:
            pass
            #print(f"Erreur de parsing: {commande.date} - {e}")

    # 3. Récupérer les ids des plats du restaurant
    result = await db.execute(select(plats.id).where(plats.id_du_restaurant == identifiant_du_restaurant))
   
    total_commandes_valider = 0

    # 4. Parcourir chaque commande et voir si au moins un plat correspond
    for commande in commandes_du_jour:
        try:
            plat_accepter_str = commande.acceptation.strip().split("/")  # format id:quantité
            for plat_info in plat_accepter_str:
                id_du_restaurant_accepteur = plat_info.split("|")[0].strip()
                if id_du_restaurant_accepteur == str(identifiant_du_restaurant):
                    total_commandes_valider += 1
                    break  # on compte cette commande une seule fois
        except Exception as e:
           # print(f"Erreur de traitement du champ plat: {commande.plat} - {e}")
           pass

    print("Total Des Commandes validées :", total_commandes_valider)
    return total_commandes_valider

async def calculer_commandes_refusees_du_jour(db: AsyncSession , identifiant_du_restaurant : int) -> int:
   
    aujourdhui = date.today()

    # 1. Charger toutes les commandes
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    # 2. Filtrer les commandes du jour
    commandes_du_jour = []
    for commande in toutes_les_commandes:
        try:
            date_de_commande = datetime.strptime(commande.date.strip(), "%Y-%m-%d %H:%M").date()
            if date_de_commande == aujourdhui:
                commandes_du_jour.append(commande)
        except Exception as e:
            pass
            #print(f"Erreur de parsing: {commande.date} - {e}")

    # 3. Récupérer les ids des plats du restaurant
    result = await db.execute(select(plats.id).where(plats.id_du_restaurant == identifiant_du_restaurant))
   
    total_commandes_annuler = 0

    # 4. Parcourir chaque commande et voir si au moins un plat correspond
    for commande in commandes_du_jour:
        try:
            plat_refuser_str = commande.annulation.strip().split("/")  # format id:quantité
            for plat_info in plat_refuser_str:
                id_du_restaurant_refuseur = plat_info.split("|")[0].strip()
                if id_du_restaurant_refuseur == str(identifiant_du_restaurant):
                    total_commandes_annuler += 1
                    break  # on compte cette commande une seule fois
        except Exception as e:
           # print(f"Erreur de traitement du champ plat: {commande.plat} - {e}")
           pass

    # print("Total Des Commandes Refusées :",  total_commandes_annuler)
    return  total_commandes_annuler

async def calculer_commandes_en_attentes_du_jour(Nbre_Total_De_Commande : int , Nbre_Total_De_Commande_Accepter : int , Nbre_Total_De_Commande_Refuser : int ) -> int :

    Nbre_Total_De_Commande_En_Attente = Nbre_Total_De_Commande - Nbre_Total_De_Commande_Accepter- Nbre_Total_De_Commande_Refuser  # ici je calcule le nombre de commande en attente c est a dire celle qui n ont ni été validées , ni refusées

    return Nbre_Total_De_Commande_En_Attente # je retourne le nombre total de commande en attente

 
# maintenant ici occupons nous des livraisons

async def calculer_livraisons_total_du_jour(db: AsyncSession , identifiant_du_restaurant : int) -> int:
    # pour avoir le nombre total de livraison qu un restaurant a fait au cours d une journée je vais procéder ainsi
 

    # 1 . je charge tous les identifiants de redistributions 

    result = await db.execute(select(livraisons)) # ceci est une requete qui me permet de charger toutes les livraisons
    toutes_les_livraisons = result.scalars().all() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python

    # 2 . je garde celle appartenant a ce restaurant

    livraisons_du_restaurant = [] # dans cette liste je ne garde les livraisons qui appartiennent a ce restaurant

    for livraison in toutes_les_livraisons :

        try :

            derniere_lettre_id_redistribution = livraison.id_de_la_redistribution.strip()[-1]
            if derniere_lettre_id_redistribution == str(identifiant_du_restaurant) : # si la redistribution appartient au restaurant alors je la garde
                livraisons_du_restaurant.append(livraison) # j enregistre la livraison comme celle du restaurant


        except Exception as e : 
            # si je n arrive pas récupérer une erreur se produit
            pass

    # 3. je trouve les dates de com
    aujourdhui = date.today()
    livraisons_du_restaurant_du_jour = [] # cette liste va me permettre de garder les livraisons  du restaurant de la journée
    for livraison in livraisons_du_restaurant : 
        result = await db.execute(
            select(commandes).where(commandes.id.contains(livraison.id_de_la_redistribution))
        )
        commande_lie_a_cette_livraison = result.scalars().first() # etant donnée qu une redistribution ne peut etre liée a une seule livraison
        date_de_commande = datetime.strptime( commande_lie_a_cette_livraison.date.strip() , "%Y-%m-%d %H:%M").date()

        if  date_de_commande == aujourdhui :  # je vérfie que la date de commande correspond a celle d aujourd hui

         livraisons_du_restaurant_du_jour.append(livraison) # je garde cette livraison

    
    total_livraison_du_jour = len(livraisons_du_restaurant_du_jour) # je compte le nombre d element de ma liste pour connaitre le nombre de livraison faites

    # print("total de livraison faites en ce jour",total_livraison_du_jour) # affichage du total de livraison journalier

    return total_livraison_du_jour # je retourne le total de livraison du jour faite
   
   
   
async def calculer_livraisons_total_du_jour_livrer(db: AsyncSession , identifiant_du_restaurant : int) -> int:
    # pour avoir le nombre total de livraison qu un restaurant a fait au cours d une journée je vais procéder ainsi
 

    # 1 . je charge tous les identifiants de redistributions 

    result = await db.execute(select(livraisons)) # ceci est une requete qui me permet de charger toutes les livraisons
    toutes_les_livraisons = result.scalars().all() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python

    # 2 . je garde celle appartenant a ce restaurant

    livraisons_du_restaurant = [] # dans cette liste je ne garde les livraisons qui appartiennent a ce restaurant

    for livraison in toutes_les_livraisons :

        try :

            derniere_lettre_id_redistribution = livraison.id_de_la_redistribution.strip()[-1]
            if derniere_lettre_id_redistribution == str(identifiant_du_restaurant) : # si la redistribution appartient au restaurant alors je la garde
                livraisons_du_restaurant.append(livraison) # j enregistre la livraison comme celle du restaurant


        except Exception as e : 
            # si je n arrive pas récupérer une erreur se produit
            pass

   

    # 3. je trouve les dates de com
    aujourdhui = date.today()
    livraisons_du_restaurant_du_jour = [] # cette liste va me permettre de garder les livraisons  du restaurant de la journée
    for livraison in livraisons_du_restaurant : 
        result = await db.execute(
            select(commandes).where(commandes.id.contains(livraison.id_de_la_redistribution))
        )
        commande_lie_a_cette_livraison = result.scalars().first() # etant donnée qu une redistribution ne peut etre liée a une seule livraison
        date_de_commande = datetime.strptime( commande_lie_a_cette_livraison.date.strip() , "%Y-%m-%d %H:%M").date()

        if  date_de_commande == aujourdhui :  # je vérfie que la date de commande correspond a celle d aujourd hui

         livraisons_du_restaurant_du_jour.append(livraison) # je garde cette livraison

    livraisons_du_restaurant_du_jour_livrer = [] # cette liste va contenir les livraisons de mes commandes qui ont été livrée


    for livraison in livraisons_du_restaurant_du_jour : # je parcours cette liste afin d en déduire les commandes qui ont déjà été livrée
        
        if livraison.date_de_livraison is not None : # si j ai une date de livraison de livraison alors cela veut dire que j ai été livrée et donc
            livraisons_du_restaurant_du_jour_livrer.append(livraison) # j ajoute cette livraison a liste des livraisons livrée

    # print("total de livraison faites en ce jour",total_livraison_du_jour) # affichage du total de livraison journalier

    total_livraison_du_jour_livrer = len(livraisons_du_restaurant_du_jour_livrer) # je compte le nombre d element de ma liste pour connaitre le nombre de livraison faites


    return total_livraison_du_jour_livrer # je retourne le total de livraison du jour faite

async def calculer_livraisons_total_du_jour_en_cours_de_livraison(db: AsyncSession , identifiant_du_restaurant : int) -> int:
    # pour avoir le nombre total de livraison qu un restaurant a fait au cours d une journée je vais procéder ainsi
 

    # 1 . je charge tous les identifiants de redistributions 

    result = await db.execute(select(livraisons)) # ceci est une requete qui me permet de charger toutes les livraisons
    toutes_les_livraisons = result.scalars().all() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python

    # 2 . je garde celle appartenant a ce restaurant

    livraisons_du_restaurant = [] # dans cette liste je ne garde les livraisons qui appartiennent a ce restaurant

    for livraison in toutes_les_livraisons :

        try :

            derniere_lettre_id_redistribution = livraison.id_de_la_redistribution.strip()[-1]
            if derniere_lettre_id_redistribution == str(identifiant_du_restaurant) : # si la redistribution appartient au restaurant alors je la garde
                livraisons_du_restaurant.append(livraison) # j enregistre la livraison comme celle du restaurant


        except Exception as e : 
            # si je n arrive pas récupérer une erreur se produit
            pass

   

    # 3. je trouve les dates de com
    aujourdhui = date.today()
    livraisons_du_restaurant_du_jour = [] # cette liste va me permettre de garder les livraisons  du restaurant de la journée
    for livraison in livraisons_du_restaurant : 
        result = await db.execute(
            select(commandes).where(commandes.id.contains(livraison.id_de_la_redistribution))
        )
        commande_lie_a_cette_livraison = result.scalars().first() # etant donnée qu une redistribution ne peut etre liée a une seule livraison
        date_de_commande = datetime.strptime( commande_lie_a_cette_livraison.date.strip() , "%Y-%m-%d %H:%M").date()

        if  date_de_commande == aujourdhui :  # je vérfie que la date de commande correspond a celle d aujourd hui

         livraisons_du_restaurant_du_jour.append(livraison) # je garde cette livraison

    livraisons_du_restaurant_du_jour_en_cours = [] # cette liste va contenir les livraisons de mes commandes qui ont été livrée


    for livraison in livraisons_du_restaurant_du_jour : # je parcours cette liste afin d en déduire les commandes qui ont déjà été livrée
        
        if livraison.date_de_livraison is None and livraison.date_de_recuperation_de_la_commande_au_restau is not None : # si j ai une date de livraison de livraison alors cela veut dire que j ai été livrée et donc
            livraisons_du_restaurant_du_jour_en_cours.append(livraison) # j ajoute cette livraison a liste des livraisons livrée

    # print("total de livraison faites en ce jour",total_livraison_du_jour) # affichage du total de livraison journalier

    total_livraison_du_jour_en_cours = len(livraisons_du_restaurant_du_jour_en_cours) # je compte le nombre d element de ma liste pour connaitre le nombre de livraison faites


    return total_livraison_du_jour_en_cours # je retourne le total de livraison du jour en cours
    

async def calculer_livraisons_total_du_jour_non_prise_en_charge(Nbre_Total_De_Livraison : int , Nbre_Total_De_Livraison_Accepter : int , Nbre_Total_De_Livraison_En_Cours : int ) -> int:

    total_de_commande_livraison_non_prise_en_charge = Nbre_Total_De_Livraison - Nbre_Total_De_Livraison_Accepter - Nbre_Total_De_Livraison_En_Cours # ici je calcule le nombre de livraison non prise ne charge

    return total_de_commande_livraison_non_prise_en_charge # je retourne le nombre de livraison non prise en charge

async def calculer_toutes_les_stats(db: AsyncSession, restaurant_id: int) -> dict:
    return {
        "total_de_commande": await calculer_total_commandes_du_jour(db, restaurant_id),
        "total_commandes_valider": await calculer_commandes_validees_du_jour(db, restaurant_id),
        "total_commandes_refuser": await calculer_commandes_refusees_du_jour(db, restaurant_id),
        "total_de_commande_en_attente": await calculer_commandes_en_attentes_du_jour(
            await calculer_total_commandes_du_jour(db, restaurant_id),
            await calculer_commandes_validees_du_jour(db, restaurant_id),
            await calculer_commandes_refusees_du_jour(db, restaurant_id)
        ),
        "total_de_livraison": await calculer_livraisons_total_du_jour(db, restaurant_id),
        "total_de_commande_livraison_livrer": await calculer_livraisons_total_du_jour_livrer(db, restaurant_id),
        "total_de_commande_livraison_en_cours": await calculer_livraisons_total_du_jour_en_cours_de_livraison(db, restaurant_id),
        "total_de_commande_livraison_non_prise_en_charge": await calculer_livraisons_total_du_jour_non_prise_en_charge(
            await calculer_livraisons_total_du_jour(db, restaurant_id),
            await calculer_livraisons_total_du_jour_livrer(db, restaurant_id),
            await calculer_livraisons_total_du_jour_en_cours_de_livraison(db, restaurant_id)
        )
    }

# Handler de notification PostgreSQL
async def verifie_la_notification(conn, pid, channel, payload):
    print(f"Notification reçue - PID: {pid}, Channel: {channel}")
    try:
        data = json.loads(payload)
        id_de_commande = data.get("id")
        # Extraction de l'ID restaurant
        parties = id_de_commande.split('/')
        restaurants_concernes = {int(p[-1]) for p in parties if p and p[-1].isdigit()}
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
    listener_task_emission_livraison = None
    listener_task_livraison_date_de_livraison = None
    listener_task_date_de_recuperation_de_la_commande_au_restau = None

    try:
        data = await websocket.receive_text()
        contenu = json.loads(data)
        if contenu.get("type") != "recherche_d_info_du_tableau_de_bord":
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
        listener_task_emission_livraison = asyncio.create_task(listen_livraison_to_postgres(stop_event))
        listener_task_livraison_date_de_livraison = asyncio.create_task(listen_livraison_date_de_livraison_to_postgres(stop_event))
        listener_task_date_de_recuperation_de_la_commande_au_restau = asyncio.create_task(listen_livraison_date_de_recuperation_de_la_commande_au_restau_to_postgres(stop_event))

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
        if listener_task_emission_livraison :
            await listener_task_emission_livraison  
        if listener_task_livraison_date_de_livraison :
            await listener_task_livraison_date_de_livraison  
        if listener_task_date_de_recuperation_de_la_commande_au_restau :
            await listener_task_date_de_recuperation_de_la_commande_au_restau  
        if rest_id in active_websockets:
            active_websockets[rest_id].remove(websocket)
            if not active_websockets[rest_id]:
                del active_websockets[rest_id]  # nettoyage

        await db.close()
