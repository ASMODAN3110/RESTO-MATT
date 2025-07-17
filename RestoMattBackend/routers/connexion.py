from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.restaurants import restaurants
from sqlalchemy import select
import json

router = APIRouter(prefix="/restaurants_connexion", tags=["restaurants_connexion"])

# Connexion d'un restaurant (enregistrement)
@router.websocket("/connexion")
async def websocket_connexion(websocket: WebSocket):
    await websocket.accept()

    async with AsyncSessionLocal() as db:  # Connexion gérée proprement
        try:
            while True:
                data = await websocket.receive_text()
                contenu = json.loads(data)

                if contenu.get("type") == "connexion":
                    nom_de_mon_restaurant = contenu.get("nom_de_mon_restaurant")
                    mot_de_passe = contenu.get("motDePasse")

                    result = await db.execute(
                        select(restaurants).where(restaurants.nom == nom_de_mon_restaurant)
                    )
                    restaurant_trouve = result.scalars().first()

                    if restaurant_trouve:
                        if restaurant_trouve.mot_de_passe == mot_de_passe:
                            await websocket.send_text(json.dumps({
                                "status": "success",
                                "message": f"Bienvenue {restaurant_trouve.nom}",
                                "action": "redirect",
                                "interface": "Dashboard",
                                "identifiant_du_restaurant": restaurant_trouve.id,
                                "nom_du_restaurant": restaurant_trouve.nom,
                            }))
                        else:
                            await websocket.send_text(json.dumps({
                                "status": "error",
                                "message": "Nom du restaurant ou mot de passe incorrect"
                            }))
                    else:
                        await websocket.send_text(json.dumps({
                            "status": "error",
                            "message": "Nom du restaurant ou mot de passe incorrect"
                        }))
                else:
                    await websocket.send_text(json.dumps({
                        "status": "error",
                        "message": "Connexion échouée (type de requête invalide)"
                    }))

        except WebSocketDisconnect:
            pass  # Le client s'est déconnecté

