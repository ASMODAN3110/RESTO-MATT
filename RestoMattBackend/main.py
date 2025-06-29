from fastapi import FastAPI
from models import Base
from connecteur.Connexion_BD import engine
from routers import restaurants


app = FastAPI()
app.include_router(restaurants.router)