from pydantic import BaseModel, validator
from typing import List
from pydantic import ValidationError


class RecetteWebSocket(BaseModel):
    nom_de_ma_recette : str
    type_de_ma_recette : str
    temps_de_ma_recette : int
    ingredients_de_ma_recette : List[str]
    instructions_de_ma_recette : List[str]
    image_base64 : str
    identifiant_du_restaurant : str
    nom_du_restaurant : str

    @validator('*', pre=True)
    def champs_vides(cls, v, field):
        if isinstance(v, str) and not v.strip():
            raise ValueError(f"{field.name} ne doit pas etre vide")
        return v
    
    @validator('image_base64')
    def verifier_base64(cls, v):
        if not v.startswith("data:image"):
            raise ValueError("Image non valide. Elle doit être encodée en base64 et commencer par 'data:image'.")
        return v