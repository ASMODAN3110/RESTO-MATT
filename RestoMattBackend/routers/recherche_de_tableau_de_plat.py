from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.restaurants import restaurants
from models.commandes import commandes
from models.livraisons import livraisons
from models.plats import plats
from models.factures import factures
from models.utilisateurs import utilisateurs
from models.personnalisation_plat import personnalisation_plat
from sqlalchemy import select, and_
from datetime import date, datetime  , timezone
import json
import asyncio
import asyncpg
from typing import Dict, List
from urllib.parse import quote
from .info_bd import connexion_a_ma_bd , addresse_ip , port_frontend

router = APIRouter( prefix="/information_du_tableau_de_plat" , tags=["information_du_tableau_de_plat"])

# Dictionnaires pour garder références des WS et noms
active_websockets: Dict[int, List[WebSocket]] = {}
active_nom_de_restaurant: Dict[int, str] = {}


async def listen_plat_to_postgres(stop_event: asyncio.Event):

    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd

    print("Listener PostgreSQL activé sur 'nouveau_plat' pour l ajout des nouveaux plats en base de donnée")
    await conn.add_listener('nouveau_plat', update_tableau_de_plat)
    try:
        await stop_event.wait()
    finally:
        print("Arrêt du listener PostgreSQL sur 'nouveau_plat' pour l ajout des nouveaux plats en base de donnée")
        await conn.close()


async def listen_update_affichage_plat_to_postgres(stop_event: asyncio.Event):

    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd

    print("Listener PostgreSQL activé sur 'update_affichage_d_un_plat' pour les plats")
    await conn.add_listener('update_affichage_d_un_plat', update_tableau_de_plat)
    try:
        await stop_event.wait()
    finally:
        print("Arrêt du listener PostgreSQL sur 'update_affichage_d_un_plat' pour les plats")
        await conn.close()


async def listen_update_disponibilite_plat_to_postgres(stop_event: asyncio.Event):

    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd

    print("Listener PostgreSQL activé sur 'update_disponibilite_d_un_plat' pour les plats")
    await conn.add_listener('update_disponibilite_d_un_plat', update_tableau_de_plat)
    try:
        await stop_event.wait()
    finally:
        print("Arrêt du listener PostgreSQL sur 'update_disponibilite_d_un_plat' pour les plats")
        await conn.close()


async def update_tableau_de_plat(conn, pid, channel, payload):
    print(f"Notification reçue - PID : {pid}, Channel: {channel}, payload: {payload}")
    try:
        # payload doit être un JSON contenant id_du_restaurant
        try:
            data = json.loads(payload)
        except Exception:
            print("Payload non JSON :", payload)
            return

        rest_id_raw = data.get("id_du_restaurant")
        if rest_id_raw is None:
            print("Pas d'id_du_restaurant dans le payload")
            return

        identifiant_du_restaurant = int(rest_id_raw)
        nom_du_restaurant = active_nom_de_restaurant.get(identifiant_du_restaurant)
        if not nom_du_restaurant:
            print("Nom du restaurant non trouvé pour id:", identifiant_du_restaurant)
            # possible que client ne se soit pas encore identifié
            return

        db = AsyncSessionLocal()
        try:
            Mon_Tableau_De_Plat = await trouve_les_plats(db, identifiant_du_restaurant, nom_du_restaurant)
        finally:
            await db.close()

        # récupère la liste (peut être vide)
        sockets = active_websockets.get(identifiant_du_restaurant, [])
        if not sockets:
            print("Aucun websocket actif pour le restaurant", identifiant_du_restaurant)
            return

        message = json.dumps({
            'status': 'update',
            'Mon_Tableau_De_Plat': Mon_Tableau_De_Plat,
        })

        # envoie à chaque websocket en gérant les erreurs individuellement
        for ws in list(sockets):  # list() pour snapshot si la liste est modifiée
            try:
                await ws.send_text(message)
            except Exception as e:
                print("Erreur en envoyant au websocket, suppression :", e)
                try:
                    sockets.remove(ws)
                except ValueError:
                    pass

    except Exception as e:
        print(f"Erreur dans update_tableau_de_plat : {e}")



async def trouve_les_plats(db: AsyncSession, rest_id: int, nom_du_restaurant: str) -> List[dict]:
   
    result = await db.execute(select(plats)) # je récupère tous les plats de mon restaurant par commande sqlalchemy
    tous_les_plats = result.scalars().all() # je récupère tous les plats de ma requete 

    plats_du_restaurant = []
    for plat in tous_les_plats:
       identifiant_du_plat = plat.id_du_restaurant # je récupère l identifiant du restaurant de ce plat

       if str(identifiant_du_plat) == str(rest_id): # si l identifiant du plat est le meme que celui de ce restaurant alors
           
            plats_du_restaurant.append(plat)

    Mon_Tableau_De_Plat = [] # je créais le tableau que je vais renvoyer a mon frontend
    for plat in plats_du_restaurant :  # je parcours  les plats appartenant a ce restaurant
        
        couleur = "" # initialisation de ma couleur
        texte_d_affichage = "" # ici je met le texte qui s affiche sur le bouton d affichage
        if plat.affichage == "oui" : # si l affichage du plat est egale a oui alors j affiche mon bouton en vert
            couleur = "green"
            texte_d_affichage = "afficher"
        elif plat.affichage == "non" : # si l affichage  du plat est egale a non alors j affiche mon bouton en rouge
            couleur = "red"
            texte_d_affichage = "désafficher"


        base_url = f"http://{addresse_ip}:{port_frontend}/restaurants"

        # Encodage URL image
        rest_id_enc = quote(str(rest_id))
        nom_rest_enc = quote(nom_du_restaurant)
        img_enc = quote(plat.lien_image)
        base_url_plat = f"{base_url}/{rest_id_enc}/{nom_rest_enc}/images_des_plats/{img_enc}"




        Mon_Tableau_De_Plat.append({
            
          "id": plat.id,
          "image" : base_url_plat ,
          "nom" : plat.nom ,
          "bouton_d_affichage"  : {

                "largeur" : " 100%" ,
                "couleur" : couleur ,
                "couleur_du_texte" : "white" ,
                "texte" : texte_d_affichage ,

           } ,

           "etat_du_switch" : plat.disponibilite.strip() , 

        })
    

    return Mon_Tableau_De_Plat
       

    

          
          
            

   
@router.websocket("/recherche")
async def websocket_recherche_tableau_de_plat(websocket: WebSocket):
    rest_id = None
    nom_du_restaurant = None
    await websocket.accept()
    db: AsyncSession = AsyncSessionLocal()
    stop_event = asyncio.Event()
    listener_task_nouveau_plat= None
    listener_task_update_affichage_d_un_plat = None
    listener_task_update_disponibilite_d_un_plat = None


    try:
        data = await websocket.receive_text()
        contenu = json.loads(data)
        if contenu.get('type') != 'recherche_d_info_du_tableau_de_plats':
            await websocket.close()
            return

        rest_id = int(contenu.get('identifiant_du_restaurant'))
        nom_du_restaurant = contenu.get('nom_du_restaurant')

        active_websockets.setdefault(rest_id, []).append(websocket)
        active_nom_de_restaurant[rest_id] = nom_du_restaurant

        Mon_Tableau_De_Plat = await trouve_les_plats(db, rest_id, nom_du_restaurant)

        await websocket.send_text(json.dumps({
            'status': 'success',
            'action': 'affichage',
            'Mon_Tableau_De_Plat': Mon_Tableau_De_Plat ,
        }))
        
        listener_task_nouveau_plat = asyncio.create_task(listen_plat_to_postgres(stop_event))

        listener_task_update_affichage_d_un_plat = asyncio.create_task(listen_update_affichage_plat_to_postgres(stop_event))

        listener_task_update_disponibilite_d_un_plat  = asyncio.create_task(listen_update_disponibilite_plat_to_postgres(stop_event))
    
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
        if listener_task_nouveau_plat:
            await listener_task_nouveau_plat
        if listener_task_update_affichage_d_un_plat:
            await listener_task_update_affichage_d_un_plat
        if listener_task_update_disponibilite_d_un_plat:
            await listener_task_update_disponibilite_d_un_plat
        
        if rest_id is not None and rest_id in active_websockets:
            active_websockets[rest_id].remove(websocket)
            if not active_websockets[rest_id]:
                del active_websockets[rest_id]
                active_nom_de_restaurant.pop(rest_id, None)
        await db.close()
