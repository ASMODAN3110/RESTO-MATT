from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.commandes import commandes
from models.livraisons import livraisons
from sqlalchemy import select, and_
from datetime import date, datetime
import json
import asyncio

router = APIRouter(
    prefix="/envoi_de_l_etat_de_la_commande",
    tags=["envoi_de_l_etat_de_la_commande"]
)

@router.websocket("/envoyeur")
async def enregistrement_de_l_etat_de_la_commande(websocket: WebSocket):
    rest_id = None 
    nom_du_restaurant = None
    await websocket.accept()
    db: AsyncSession = AsyncSessionLocal()
   
    try:
        data = await websocket.receive_text()
        contenu = json.loads(data)
        if contenu.get('type') != 'enregistrement_de_l_etat_de_la_commande':
            await websocket.close()
            return

        rest_id = int(contenu.get('identifiant_du_restaurant'))
        nom_du_restaurant = contenu.get('nom_du_restaurant')
        id_de_la_redistribution = contenu.get('id_de_la_redistribution')

        # Date + heure actuelle
        aujourdhui = datetime.now()

        # Transformation en string
        aujourdhui_str = aujourdhui.strftime("%Y-%m-%d %H:%M:%S") # je convertis la date en string et en prenant la date d aujourd hui avec ces minutes et ces secondes
        # maintenant ici je vais récupérer l identifiant de ta commande et y faire un update par rapport a si tu as accepter la commande ou a si tu as refusé la commande

        identifiant_de_la_commande = contenu.get('identifiant_de_la_commande') # ici je récupère l identifiant de la commande
        etat_de_ma_commande = contenu.get('etat_de_ma_commande') # ici je récupère l état de ma commande qui est actuelle afficher
        
        # Récupérer la commande en question grace a son identifiant
        result = await db.execute(
            select(commandes).where(commandes.id == identifiant_de_la_commande)
        )
        ma_commande = result.scalar_one_or_none() # je recupère la commande en question et je vais l update

        if etat_de_ma_commande == 'commande_accepter' : 
          
          if ma_commande:
            # Modifier les champs
            if ma_commande.acceptation is None or ma_commande.acceptation == "" :
               ma_commande.acceptation = str(rest_id) + " | " + aujourdhui_str + " / "
            else :
               ma_commande.acceptation = ma_commande.acceptation + str(rest_id) + " | " + aujourdhui_str + " / "

          await db.commit()

          # lorsqu une commande est accepter ce qui se passe est que je dois le signaler dans la table de livraison pour qu on puisse la livrée

          nouvelle_livraison = livraisons(
             id_de_la_redistribution = id_de_la_redistribution , # je signale qu il y a une livraison en attente
          )

          db.add(nouvelle_livraison) # j aujoute ma nouvelle livraison
          await db.commit() # je commit dans ma base de donnée cette nouvelle livraison
        
        elif etat_de_ma_commande == 'commande_refuser' :
            
          if ma_commande:
            # Modifier les champs
            if ma_commande.annulation is None or ma_commande.annulation == "" :
               ma_commande.annulation = str(rest_id) + " | " + aujourdhui_str + " / "
            else :
               ma_commande.annulation = ma_commande.annulation + str(rest_id) + " | " + aujourdhui_str + " / "
          await db.commit()
        
      
        await websocket.send_text(json.dumps({
            'status': 'success',
            'action': 'desaffichage',
            #'Mon_Tableau_De_Commande_Journaliere': Mon_Tableau_De_Commande_Journaliere
        }))
        

        while True:
            try:
                await websocket.receive_text()
            except WebSocketDisconnect:
                break
            await asyncio.sleep(0.1)
    except Exception as e:
        print(f"Erreur WebSocket: {e}")
    finally:
        
        await db.close()
