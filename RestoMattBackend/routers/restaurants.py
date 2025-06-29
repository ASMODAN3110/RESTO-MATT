from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.restaurants import restaurants
from sqlalchemy import select
import json

router = APIRouter(prefix="/restaurants", tags=["restaurants"])

# Connexion d'un restaurant (enregistrement)
@router.websocket("/connexion")
async def websocket_connexion(websocket: WebSocket):
    await websocket.accept()
    db: AsyncSession = AsyncSessionLocal()

    try:
        while True:
            data = await websocket.receive_text()
            contenu = json.loads(data)

            if contenu.get("type") == "connexion":
                nom_de_mon_restaurant = contenu.get("nom_de_mon_restaurant")
                mot_de_passe = contenu.get("motDePasse")

                recherche_mon_restaurant = await db.execute(
                    select(restaurants).where(restaurants.nom == nom_de_mon_restaurant)
                )
                restaurant_trouve = recherche_mon_restaurant.scalars().first()

                if restaurant_trouve:
                    if restaurant_trouve.mot_de_passe == mot_de_passe:
                        await websocket.send_text(json.dumps({
                            "status": "success",
                            "message": f"Bienvenue {nom_de_mon_restaurant}",
                            "action": "redirect",
                            "interface": "Dashboard"
                        }))
                    else:
                        await websocket.send_text(json.dumps({
                            "status": "error",
                            "message": "Mot de passe incorrect"
                        }))
                else:
                    await websocket.send_text(json.dumps({
                        "status": "error",
                        "message": "Ce restaurant n'existe pas"
                    }))
            else:
                await websocket.send_text(json.dumps({
                    "status": "error",
                    "message": "Type de requête inconnu"
                }))

    except WebSocketDisconnect:
        print("Client déconnecté du WS /connexion")
    finally:
        await db.close()
