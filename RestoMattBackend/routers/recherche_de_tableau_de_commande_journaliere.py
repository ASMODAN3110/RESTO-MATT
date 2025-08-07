from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from connecteur.Connexion_BD import AsyncSessionLocal
from models.restaurants import restaurants
from models.commandes import commandes
from models.livraisons import livraisons  # import de la table livraison
from models.plats import plats
from models.factures import factures
from models.utilisateurs import utilisateurs # import de ma table ou  j enregistre mes users
from models.personnalisation_plat import personnalisation_plat # import de ma table ou je personnalise mes différents plats
from sqlalchemy import select , and_
from datetime import date, datetime
import json
import asyncio
import asyncpg
from typing import Dict , List

router = APIRouter(prefix="/information_du_tableau_de_commande_journaliere", tags=["information_du_tableau_de_commande_journaliere"])

# Dictionnaire pour garder une référence aux WebSockets actives par restaurant
active_websockets: Dict[int, List[WebSocket]] = {}


@router.websocket("/recherche")
async def websocket_recherche_tableau_de_bord(websocket: WebSocket):
    await websocket.accept()
    db: AsyncSession = AsyncSessionLocal()
 

    try:

        data = await websocket.receive_text()

        contenu = json.loads(data)

        if contenu.get("type") != "recherche_d_info_du_tableau_de_commande_journaliere":
            await websocket.close()
            return

        rest_id = int(contenu.get("identifiant_du_restaurant"))
        nom_du_restaurant = contenu.get("nom_du_restaurant")
        
        active_websockets.setdefault(rest_id,[]).append(websocket)

        # pour avoir le nombre total de livraison qu un restaurant a fait au cours d une journée je vais procéder ainsi
 

        # 1 . je charge tous les identifiants de redistributions 
        aujourdhui = date.today()
        result = await db.execute(select(commandes)) # ceci est une requete qui me permet de charger toutes les livraisons
        toutes_les_commandes = result.scalars().all() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python

        # 2 . je garde celle appartenant a ce restaurant

        commandes_du_restaurant = [] # dans cette liste je ne garde les commandes qui appartiennent a ce restaurant

        for commande in toutes_les_commandes : # je parcours mon tableau de toutes les commandes

            date_de_commande = datetime.strptime(commande.date.strip(), "%Y-%m-%d %H:%M").date() # je récupère la date de ma commande

            if date_de_commande == aujourdhui: # je compare la date de ma commande et celle d aujourd hui

                try : # si c est une commande d aujourd hui

                    liste_de_sous_commande = commande.id.strip("/").split("/") # maintenant a partir de l identifiant de la commande je récupère les sous commandes a l intérieur ou redistribution

                    for sous_commande in liste_de_sous_commande : # pour chaque redistributiion de cette commande
                    
                        derniere_lettre_id_redistribution = sous_commande.strip()[-1] # je récupère la dernière lettre de chaque redistribution 
                        if derniere_lettre_id_redistribution == str(rest_id)  : # si la redistribution appartient au restaurant alors je la garde
                            commandes_du_restaurant.append(commande) # j enregistre la commande comme celle du restaurant
                            break # je casse ma boucle car dans une commande il ne peut qu y avoir que maximum une sous commande appartenant a ce restaurant


                except Exception as e : 
                    # si je n arrive pas récupérer une erreur se produit
                    pass

       

        # 3 . maintenant que j ai toutes les commandes du jour du restaurant
        #  je peux récupérer les informations suivantes le nom de la commande ,
        #  le prix total de la commande , 
        # le nom de la personne ayant commandé ,
        #  etat de la commande , le nombre de plats de la commande , 
        # ensuite une liste de plat contenant pour chaque le prix unitaire ,
        #  quantité , total , personnalisation , le code de livraison de la commande

        """
            const Mon_Tableau_De_Commande_Journaliere = [

                    {

                    "photo" : require("../../assets/jpg/plat5.jpg") ,
                    "titre" : "commande 1" ,
                    "prix_total" : 5000 ,
                    "nbre_total_de_plat" : 4 ,
                    "nom_du_client" : "Fabrice Ondoua" ,
                    "etat_de_la_commande" : "En Attente De Validation" ,
                    "mot_de_passe" : "4#2#3"  , // le format du mot de passe est le suivant id du restaurant ou il passe la commande , identifiant de la personne qui passe la commande , et le nombre de commande que cette personne a faite
                    "liste_des_plats" : [

                        {
                        "mon_lien" : require("../../assets/jpg/plat1.jpg") ,
                        "nom" : "eru couscous" ,
                        "prix_unitaire" : 1000 ,
                        "quantite" : 2,
                        "prix_total" :  2000,
                        "personnalisation" :  "mettez beaucoup d huile", 
                        } , 

                        {
                        "mon_lien" : require("../../assets/jpg/plat2.jpg") ,
                        "nom" : "okok sale" ,
                        "prix_unitaire" : 1500 ,
                        "quantite" : 2,
                        "prix_total" :  3000,
                        "personnalisation" :  "je veux du bon manioc avec", 
                        } , 




                    ] ,

                    } , 
            ]
        """

        Mon_Tableau_De_Commande_Journaliere = [] # mon frontend utilise le meme tableau pour organiser ces informations je vais le lui renvoyer directement
      
        for index_de_la_commande , commande in enumerate(commandes_du_restaurant) : #  parcours de ma boucle contenant les commandes que je dois traiter
            
            # récupérons maintenant le prix de cette redistribution ou sous commande
            try : # si c est une commande d aujourd hui

                liste_de_sous_commande = commande.id.strip("/").split("/") # maintenant a partir de l identifiant de la commande je récupère les sous commandes a l intérieur ou redistribution

                for index_de_la_sous_commande , sous_commande in enumerate(liste_de_sous_commande) : # pour chaque redistributiion de cette commande

                    derniere_lettre_id_redistribution = sous_commande.strip()[-1] # je récupère la dernière lettre de chaque redistribution 

                    if derniere_lettre_id_redistribution == str(rest_id)  : # si la redistribution appartient au restaurant alors je la garde
                        
                        # si j arrive ici cela veut dire  que cette sous commande appartient a ce restaurant
                        result = await db.execute(select(factures).where(factures.id_de_la_commande == commande.id)) # ceci est une requete qui me permet de charger toutes les livraisons
                        information_de_la_facture = result.scalars().first() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python
                        chaine_de_prix_total_de_chaque_sous_commande = information_de_la_facture.prix_total # je recupère tous les totaux de chaque sous commande
                        liste_de_prix_total_de_chaque_sous_commande = chaine_de_prix_total_de_chaque_sous_commande.strip("/").split("/") # cela me permet de récupérer chaque prix total contenu dans cette commande
                        prix_total_de_ma_sous_commande = liste_de_prix_total_de_chaque_sous_commande[index_de_la_sous_commande] # car je les enregistre dans le meme ordre que la chaine de sous commande
                        print("voici le prix total de ma sous commande",prix_total_de_ma_sous_commande)
                        # maintenant le nombre total de plat de cette redistribution  ou de cette sous commande
                        chaine_de_plat = commande.plat # je récupère la chaine de plat de ma commande en sachant qu a l intérieur il peut y avoir des plats de d autres restaurants donc vérifions d abord
                        liste_de_plat = chaine_de_plat.strip("/").split("/") # je fais une liste de plat de la commande en question
                        tableau_de_plat_de_cette_commande_appartenant_a_ce_resto = [] # je fais une liste dans laquelle je garderais les plats de la commande qui appartiennent a ce restaurant
                        liste_info_des_plats = [] # dans cette liste je garde les différents informations de chaque plats de la sous commande appartenant a ce restaurant
                        for plat in liste_de_plat : # je parcours ma liste de plat pour pouvoir garder les plats appartenant a ce restaurant

                            # tout d abord récupérons l identifiant de ce plat 

                            identifiant_du_plat = int(plat.strip().split(":")[0]) # ce qui fait ici que j ai récupérer l identifiant du plat en question

                            result = await db.execute(select(plats.id_du_restaurant).where(plats.id == identifiant_du_plat)) # ceci est une requete qui me permet de charger toutes les livraisons
                            identifiant_du_restaurant_de_ce_plat = result.scalars().first() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python

                            # maintenant vérifions que l identifiant de ce plat appartiennent a ce restaurant
                            if str(rest_id) == str(identifiant_du_restaurant_de_ce_plat) : # si l identifiant de mon restaurant est le meme que celui du plat alors ce plat appartient au restaurant
                                tableau_de_plat_de_cette_commande_appartenant_a_ce_resto.append(plat) # j ajoute le plat en question
                             
                        nbre_total_de_plat = 0 # j initialise le nombre de plat 
                          
                        for plat in tableau_de_plat_de_cette_commande_appartenant_a_ce_resto : # je parcours ce tableau maintenant pour avoir le nombre de plat de cette sous commande
                            # print("voici mon tableau de plat appartenant a ce restaurant",tableau_de_plat_de_cette_commande_appartenant_a_ce_resto)
                            quantite_de_ce_plat = int (plat.strip().split(":")[1]) # je prend la quantite
                            nbre_total_de_plat += quantite_de_ce_plat # ceci me permet d avoir le nombre total de plat 

                            # après avoir eu la quantité de chaque sous commande en sachant que tous les plats qui s y retrouvent sont de ce restaurant manque plus qu a obtenir les informations de  ces plats et de les organisés sous forme de liste

                            id_plat =  int (plat.strip().split(":")[0]) # je prend l identifiant du plat pour aller chercher ces informations
                            result = await db.execute(select(plats).where(plats.id ==  id_plat)) # ceci est une requete qui me permet de charger toutes les livraisons
                            mon_plat = result.scalars().first() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python
                            # a  l interieur de ce trouve toutes les informations concernant ce plat

                            # maintenant je prends la personnalisation de la commande 
                            
                            result = await db.execute(
                                select(personnalisation_plat.description).where(
                                    and_(
                                        personnalisation_plat.id_redistribution == sous_commande,
                                        personnalisation_plat.id_du_plat == id_plat
                                    )
                                )
                            ) # ceci est une requete qui me permet de prendre la personnalisation d un type de plat par rapport a un restaurant
                            ma_personnalisation = result.scalars().first() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python

                            # maintenant j enregistre les données de ce plat dans une liste


                            base_url_plat = f"http://10.98.202.191:8000/restaurants/{rest_id}/{nom_du_restaurant}/images_des_plats/{mon_plat.lien_image}"
                            
                            liste_info_des_plats.append(
                                {
                                    "mon_lien" : f"{base_url_plat}" ,
                                    "nom" : mon_plat.nom ,
                                    "prix_unitaire" : mon_plat.prix ,
                                    "quantite" : quantite_de_ce_plat,
                                    "prix_total" : mon_plat.prix * quantite_de_ce_plat ,
                                    "personnalisation" : ma_personnalisation , 
                                } , 

                            )

                            # print("liste_info_des_plats", liste_info_des_plats)

                        # maintenant récupérons le nom de l utilisateur de l utilisateur 

                        identifiant_du_client = int(commande.id_de_l_utilisateur) # ceci me permet d avoir l identifiant du client client maintenant je trouve son nom
                        result = await db.execute(select(utilisateurs.nom).where(utilisateurs.id == identifiant_du_client)) # ceci est une requete qui me permet de charger toutes les livraisons
                        # et pour finir j obtiens le nom de mon client
                        nom_du_client = result.scalars().first() # ceci me permet de convertir ma requete en objet sqlalchemy que je peux utiliser directement dans mon code python
                 
                        # maintenant récuperons le code de livraison

                        mon_code_de_livraison = commande.code_de_livraison.split("|")[index_de_la_sous_commande].strip() # ceci me permet de récupérer mon code de livraison
                       
                        # maintenant nous allons récupérer l etat de la livraison soit Validé , Refusé , En Attente

                        # commencons d abord par trouver si cette commande est validé ou pas

                        # je declare un etat de livraison je le mets d abord vide

                        etat_de_la_commande = "En Attente" # ceci me permet d avoir un etat vide qui pourra etre modifier au fur et a mesure
                      
                        if not commande.acceptation:
                          plat_accepter_str = []
                        else:
                            plat_accepter_str = commande.acceptation.strip().split("/")  # format id:quantité # format id:quantité

                        for plat_info in plat_accepter_str:
                            try :
                                id_du_restaurant_accepteur = plat_info.split("|")[0].strip()
                                if id_du_restaurant_accepteur == str(rest_id):
                                    etat_de_la_commande = "Validé" # ici je mets l etat de la commande a validé
                                    break  # on compte cette commande une seule fois
                            except Exception as e:
                                continue

                        if not commande.annulation:
                          plat_refuser_str = []
                        else:
                            plat_refuser_str = commande.annulation.strip().split("/") # format id:quantité

                        for plat_info in plat_refuser_str:
                            try :
                                id_du_restaurant_refuseur = plat_info.split("|")[0].strip()
                                if id_du_restaurant_refuseur == str(rest_id):
                                    etat_de_la_commande = "Refusé" # ici je mets l etat de la commande a validé
                                    break  # on compte cette commande une seule fois
                            except Exception as e:
                                continue
                        
                        base_url = "http://10.98.202.191:8000/restaurants"
                        Mon_Tableau_De_Commande_Journaliere.append( 

                            {

                                "photo" : f"{base_url}/MATT_COMMANDE.jpg" ,
                                "titre" : f"commande {index_de_la_commande+1}" ,
                                "prix_total" : f"{prix_total_de_ma_sous_commande}" ,
                                "nbre_total_de_plat" : f"{nbre_total_de_plat}" ,
                                "nom_du_client" : f"{nom_du_client}" ,
                                "etat_de_la_commande" : f"{etat_de_la_commande}" ,
                                "mot_de_passe" : f"{mon_code_de_livraison}"  , 
                                "liste_des_plats" : liste_info_des_plats ,

                            } 
                        )

            except Exception as e :

                # si je n arrive pas récupérer une erreur se produit
                print(f"Erreur pour commande {commande.id} :", e)
          
        # print("Ceci est mon tableau de commande journaliere",Mon_Tableau_De_Commande_Journaliere)
        
        await websocket.send_text(json.dumps({
            "status": "success", 
            "action": "affichage",
            "Mon_Tableau_De_Commande_Journaliere" : Mon_Tableau_De_Commande_Journaliere , # j envoie le tableau contenant mon tableau de commande journaliere
          
        }))

       
       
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
       
        if rest_id in active_websockets:
            active_websockets[rest_id].remove(websocket)
            if not active_websockets[rest_id]:
                del active_websockets[rest_id]  # nettoyage

        await db.close()
