from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.recette import recette
import json
import os
import base64
from datetime import datetime

router = APIRouter(prefix="/restaurants_creation_de_recette", tags=["restaurants_creation_de_recette"])


@router.websocket("/createur_de_recette") # ceci est le nom de ma route pour la création de mes interfaces
async def websocket_createur_de_recette(websocket:WebSocket) : # ceci est le nom de ma fonction qui me permet de créer ma recette dans laquelle je récupère le websocket envoyé
    await websocket.accept() # j accepte mon websocket dans cette fonction
    db : AsyncSession = AsyncSessionLocal()

    try :
      
      while True :
          data = await websocket.receive_text()
          contenu = json.loads(data)

          if contenu.get("type") == "enregistrement" :

            nom_de_ma_recette = contenu.get("nom_de_ma_recette")
            type_de_ma_recette = contenu.get("type_de_ma_recette")
            temps_de_ma_recette = contenu.get("temps_de_ma_recette")
            ingredients_de_ma_recette = contenu.get("ingredients_de_ma_recette")
            ingredients_de_ma_recette = "||".join(ingredients_de_ma_recette)
            instructions_de_ma_recette = contenu.get("instructions_de_ma_recette")
            instructions_de_ma_recette = "||".join(instructions_de_ma_recette)
            mon_image_en_base64 = contenu.get("image_base64")
            identifiant_du_restaurant = contenu.get("identifiant_du_restaurant")
            nom_du_restaurant = contenu.get("nom_du_restaurant")

            # === Début : Traitement de l image base 64 ===

            dossier_de_tous_les_restaurants = "restaurants" #  ce dossier servira a garder toutes informations d un restaurant (images des recettes , images des plats etc)
            os.makedirs(dossier_de_tous_les_restaurants, exist_ok=True) # création de ce dossier

            dossier_de_ce_restaurant = identifiant_du_restaurant + "/" + nom_du_restaurant + "/" + "images_des_recettes" # voici le nom du dossier spécifique pour les restaurants
           
            # Chemin complet : restaurants/resto123_Le_Bon_Gout
            dossier_combine = os.path.join(dossier_de_tous_les_restaurants, dossier_de_ce_restaurant)

            # Création du sous-dossier
            os.makedirs(dossier_combine, exist_ok=True) 

            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            nom_fichier_image = f"recette_{timestamp}.png"
            chemin_complet = os.path.join(dossier_combine , nom_fichier_image)

            if mon_image_en_base64 and mon_image_en_base64.startswith("data:image"):
               mon_image_en_base64 = mon_image_en_base64.split(",")[1] # Retirer le header

            try :
               
                with open(chemin_complet, "wb") as f :
                  f.write(base64.b64decode(mon_image_en_base64))
                lien_image = f"/{chemin_complet}"

            except Exception as e:
               await websocket.send_text(json.dumps({
                  "status" : "error" ,
                  "message" : f"Erreur lors de l enregistrement de l image : {str(e)}"

               }))
               continue

            # === Fin traitement image ===
            
            
            ma_recette = recette(
                titre = nom_de_ma_recette ,
                id_du_mood = "" ,
                lien_photo = lien_image ,
                categorie = type_de_ma_recette ,
                temps = int(temps_de_ma_recette) ,
                ingredient = ingredients_de_ma_recette ,
                etape = instructions_de_ma_recette
 

            )

            db.add(ma_recette)

            await db.commit()

            await websocket.send_text(json.dumps({
                "status": "success",
                "message": "Félicitations ! Votre recette a bien été enregistrée.",
                "action": "redirect",
                "interface": "Gestion_Des_Recettes"
            }))



    
    except WebSocketDisconnect :
        # Ici la personne c est déconnecté
        pass

    finally :
        await db.close() # fermeture de la base de donnée


