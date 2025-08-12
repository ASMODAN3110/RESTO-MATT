from fastapi import FastAPI
from models import Base
from connecteur.Connexion_BD import engine
from routers import connexion
from routers import creation_de_recette
from routers import createur_de_donnee
from routers import recherche_des_restaurants
from routers import recherche_info_restaurant
from routers import recherche_info_tableau_de_bord
from routers import recherche_de_tableau_de_commande_journaliere
from routers import envoi_l_etat_de_la_commande
from routers import recherche_de_tableau_de_commande
from routers import creation_de_plat
from routers import recherche_info_statistiques
from routers import recherche_de_tableau_de_plat
from routers import mise_a_jour_d_un_plat

import os
# Créer automatiquement le dossier s'il n'existe pas
os.makedirs("images_recettes", exist_ok=True)
from fastapi.staticfiles import StaticFiles

app = FastAPI() 

app.include_router(connexion.router)
app.include_router(creation_de_recette.router)
app.mount("/restaurants", StaticFiles(directory="restaurants"), name="restaurants")
app.include_router(createur_de_donnee.router)
app.include_router(recherche_des_restaurants.router)
app.include_router(recherche_info_restaurant.router)
app.include_router(recherche_info_tableau_de_bord.router)
app.include_router(recherche_de_tableau_de_commande_journaliere.router)
app.include_router(envoi_l_etat_de_la_commande.router)
app.include_router(recherche_de_tableau_de_commande.router)
app.include_router(creation_de_plat.router)
app.include_router(recherche_info_statistiques.router)
app.include_router(recherche_de_tableau_de_plat.router)
app.include_router(mise_a_jour_d_un_plat.router)










