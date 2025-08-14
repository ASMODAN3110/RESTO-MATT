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
from datetime import date, datetime , timezone
import json
import asyncio
import asyncpg
from typing import Dict, List
from urllib.parse import quote
from .info_bd import connexion_a_ma_bd , addresse_ip , port_frontend

router = APIRouter(
    prefix="/information_du_tableau_de_commande_journaliere",
    tags=["information_du_tableau_de_commande_journaliere"] 
)

# Dictionnaires pour garder références des WS et noms
active_websockets: Dict[int, List[WebSocket]] = {}
active_nom_de_restaurant: Dict[int, str] = {}


def _parse_date_for_sort(d):
    """
    Retourne un objet datetime (naive ou aware) utilisable pour le tri.
    Si impossible, retourne datetime.min pour forcer la valeur en fin lors du tri décroissant.
    """
    if d is None:
        return datetime.min

    # si c'est déjà un datetime
    if isinstance(d, datetime):
        return d

    # si c'est un timestamp numérique
    if isinstance(d, (int, float)):
        try:
            return datetime.fromtimestamp(d, tz=timezone.utc)
        except Exception:
            return datetime.min

    # si c'est une string
    s = str(d).strip()
    if not s:
        return datetime.min

    # 1) Essayer le format attendu "YYYY-MM-DD HH:mm" (sans secondes)
    try:
        return datetime.strptime(s, "%Y-%m-%d %H:%M")
    except ValueError:
        pass

    # 2) Essayer avec secondes si jamais (YYYY-MM-DD HH:mm:ss)
    try:
        return datetime.strptime(s, "%Y-%m-%d %H:%M:%S")
    except ValueError:
        pass

    # 3) Essayer parsing ISO (accepte les fuseaux si présents)
    try:
        # fromisoformat gère 'YYYY-MM-DDTHH:MM:SS' et avec offset si présent
        return datetime.fromisoformat(s)
    except Exception:
        pass

    # 4) fallback : invalide -> placé en fin
    return datetime.min

def trier_mon_tableau_par_date_desc(tableau):
    """
    Trie en place le tableau (liste de dicts) par clé 'date' décroissante.
    Retourne la même liste triée pour chainage si nécessaire.
    """
    tableau.sort(key=lambda item: _parse_date_for_sort(item.get('date')), reverse=True)
    return tableau

async def listen_commande_journaliere_to_postgres(stop_event: asyncio.Event):

    conn =  await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd

    print("Listener PostgreSQL activé sur 'nouvelle_commande' pour les commandes journalière")
    await conn.add_listener('nouvelle_commande', update_commande_tableau_de_commande_journaliere)
    try:
        await stop_event.wait()
    finally:
        print("Arrêt du listener PostgreSQL pour cette connexion pour les commandes journalière")
        await conn.close()

async def listen_acceptation_to_postgres(stop_event: asyncio.Event):
    # Se connecter à PostgreSQL
    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd


    print("Listener PostgreSQL activé sur update_acceptation  pour les commandes journalière")

    # s' abonner aux notifications
    await conn.add_listener('update_acceptation', update_commande_tableau_de_commande_journaliere)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()

    finally:
        print("Arret du listener PostgreSQL pour cette update_acceptation pour les commandes journalière")
        await conn.close()

async def listen_annulation_to_postgres(stop_event: asyncio.Event):
    # se connecter à PostgreSQL
    conn = await connexion_a_ma_bd() # je me connecte a ma bd a pour écouter ma bd

    print("Listener PostgreSQL activé sur update_annulation pour les commandes journalières")

    # s abonner aux notifications
    await conn.add_listener('update_annulation',update_commande_tableau_de_commande_journaliere)
    try:
        # Bloquer jusqu à la demande d arret
        await stop_event.wait()
    finally:
        print("Arret du listener pour cette update_annulation pour les commandes journalières")
        await conn.close()


async def update_commande_tableau_de_commande_journaliere(conn, pid, channel, payload):
    print(f"Notification reçue - PID: {pid}, Channel: {channel}")
    try:
        data = json.loads(payload)
        id_de_commande = data.get("id")
        parties = id_de_commande.strip("/").split("/")
        restaurants_concernes = {int(p.split("-")[1]) for p in parties if p and p.split("-")[1].isdigit()}
        for rest_id in restaurants_concernes:
            nom_du_restaurant = active_nom_de_restaurant.get(rest_id, "")
            for ws in active_websockets.get(rest_id, []):
                try:
                    db: AsyncSession = AsyncSessionLocal()
                    Mon_Tableau_De_Commande_Journaliere = await trouve_les_commandes_journaliere(
                        db, rest_id, nom_du_restaurant
                    )
                    await ws.send_text(json.dumps({
                        "status": "update",
                        "Mon_Tableau_De_Commande_Journaliere": Mon_Tableau_De_Commande_Journaliere
                    }))
                finally:
                    await db.close()
    except Exception as e:
        print(f"Erreur dans update_commande_journaliere: {e}")

async def trouve_les_commandes_journaliere(
    db: AsyncSession, rest_id: int, nom_du_restaurant: str
) -> List[dict]:
    aujourdhui = date.today()
    result = await db.execute(select(commandes))
    toutes_les_commandes = result.scalars().all()

    commandes_du_restaurant = []
    for commande in toutes_les_commandes:
        date_de_commande = datetime.strptime(
            commande.date.strip(), "%Y-%m-%d %H:%M:%S"
        ).date()
        if date_de_commande == aujourdhui:
            try:
                liste_de_sous_commande = commande.id.strip("/").split("/")
                for sous_commande in liste_de_sous_commande:
                    if sous_commande.strip().split("-")[1] == str(rest_id):
                        commandes_du_restaurant.append(commande)
                        break
            except:
                pass

    Mon_Tableau_De_Commande_Journaliere: List[dict] = []
    base_url = f"http://{addresse_ip}:{port_frontend}/restaurants"

    for index_de_la_commande, commande in enumerate(commandes_du_restaurant):
        liste_de_sous = commande.id.strip("/").split("/")
        for index_de_la_sous_commande, sous_commande in enumerate(liste_de_sous):
            if sous_commande.strip().split("-")[1] != str(rest_id):
                continue

            # Récupération de la facture
            result_facture = await db.execute(
                select(factures).where(factures.id_de_la_commande == commande.id)
            )
            information_de_la_facture = result_facture.scalars().first()
            liste_prix = information_de_la_facture.prix_total.strip("/").split("/")
            prix_total_de_ma_sous_commande = liste_prix[index_de_la_sous_commande]

            # Plats
            liste_plats = commande.plat.strip("/").split("/")
            liste_info_des_plats = []
            nbre_total_de_plat = 0
            for plat in liste_plats:
                id_plat, quantite = map(int, plat.split(':'))
                result_resto = await db.execute(
                    select(plats.id_du_restaurant).where(plats.id == id_plat)
                )
                if result_resto.scalars().first() != rest_id:
                    continue
                nbre_total_de_plat += quantite
                mon_plat = (await db.execute(
                    select(plats).where(plats.id == id_plat)
                )).scalars().first()
                ma_personnalisation = (await db.execute(
                    select(personnalisation_plat.description).where(
                        and_(
                            personnalisation_plat.id_redistribution == sous_commande,
                            personnalisation_plat.id_du_plat == id_plat
                        )
                    )
                )).scalars().first()

                # Encodage URL image
                rest_id_enc = quote(str(rest_id))
                nom_rest_enc = quote(nom_du_restaurant)
                img_enc = quote(mon_plat.lien_image)
                base_url_plat = f"{base_url}/{rest_id_enc}/{nom_rest_enc}/images_des_plats/{img_enc}"

                liste_info_des_plats.append({
                    'mon_lien': base_url_plat,
                    'nom': mon_plat.nom,
                    'prix_unitaire': mon_plat.prix,
                    'quantite': quantite,
                    'prix_total': mon_plat.prix * quantite,
                    'personnalisation': ma_personnalisation
                })

            # Nom du client
            result_client = await db.execute(
                select(utilisateurs.nom).where(
                    utilisateurs.id == int(commande.id_de_l_utilisateur)
                )
            )
            nom_du_client = result_client.scalars().first()

            # Code de livraison
            mon_code_de_livraison = commande.code_de_livraison.split('|')[index_de_la_sous_commande].strip()

            # Etat commande selon logique initiale
            etat_de_la_commande = 'En Attente'
            if commande.acceptation:
                for plat_info in commande.acceptation.strip().split('/'):
                    try:
                        if plat_info.split('|')[0].strip() == str(rest_id):
                            etat_de_la_commande = 'Validé'
                            break
                    except:
                        pass
            if commande.annulation:
                for plat_info in commande.annulation.strip().split('/'):
                    try:
                        if plat_info.split('|')[0].strip() == str(rest_id):
                            etat_de_la_commande = 'Refusé'
                            break
                    except:
                        pass

            Mon_Tableau_De_Commande_Journaliere.append({
                'photo': f"{base_url}/MATT_COMMANDE.jpg",
                'titre': f"commande {index_de_la_commande+1}",
                'prix_total': prix_total_de_ma_sous_commande,
                'nbre_total_de_plat': nbre_total_de_plat,
                'nom_du_client': nom_du_client,
                'etat_de_la_commande': etat_de_la_commande,
                'mot_de_passe': mon_code_de_livraison,
                'liste_des_plats': liste_info_des_plats , 
                'identifiant_de_la_commande' : commande.id ,
                'id_de_la_redistribution' : sous_commande ,
                'date' : commande.date
            })
    
    trier_mon_tableau_par_date_desc(Mon_Tableau_De_Commande_Journaliere)   
    return Mon_Tableau_De_Commande_Journaliere

@router.websocket("/recherche")
async def websocket_recherche_tableau_de_commande_journaliere(websocket: WebSocket):
    rest_id = None
    nom_du_restaurant = None
    await websocket.accept()
    db: AsyncSession = AsyncSessionLocal()
    stop_event = asyncio.Event()
    listener_task_commande_journaliere = None
    listener_task_update_acceptation_commande_journaliere = None
    listener_task_update_annulation_commande_journaliere = None


    try:
        data = await websocket.receive_text()
        contenu = json.loads(data)
        if contenu.get('type') != 'recherche_d_info_du_tableau_de_commande_journaliere':
            await websocket.close()
            return

        rest_id = int(contenu.get('identifiant_du_restaurant'))
        nom_du_restaurant = contenu.get('nom_du_restaurant')

        active_websockets.setdefault(rest_id, []).append(websocket)
        active_nom_de_restaurant[rest_id] = nom_du_restaurant

        Mon_Tableau_De_Commande_Journaliere = await trouve_les_commandes_journaliere(
            db, rest_id, nom_du_restaurant
        )
        await websocket.send_text(json.dumps({
            'status': 'success',
            'action': 'affichage',
            'Mon_Tableau_De_Commande_Journaliere': Mon_Tableau_De_Commande_Journaliere
        }))

        listener_task_commande_journaliere = asyncio.create_task(
            listen_commande_journaliere_to_postgres(stop_event)
        )

        listener_task_update_acceptation_commande_journaliere = asyncio.create_task(
            listen_acceptation_to_postgres(stop_event)
        )

        listener_task_update_annulation_commande_journaliere  = asyncio.create_task(
            listen_annulation_to_postgres(stop_event)
        )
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
        if listener_task_commande_journaliere:
            await listener_task_commande_journaliere
        if listener_task_update_acceptation_commande_journaliere:
            await listener_task_update_acceptation_commande_journaliere
        if listener_task_update_annulation_commande_journaliere:
            await listener_task_update_annulation_commande_journaliere
        if rest_id is not None and rest_id in active_websockets:
            active_websockets[rest_id].remove(websocket)
            if not active_websockets[rest_id]:
                del active_websockets[rest_id]
                active_nom_de_restaurant.pop(rest_id, None)
        await db.close()
