from pydantic import BaseModel, model_validator, field_validator, ValidationError
from typing import List

class RecetteWebSocket(BaseModel):
    nom_de_ma_recette: str
    type_de_ma_recette: str
    temps_de_ma_recette: int  # Note: ceci est un entier, pas une string
    ingredients_de_ma_recette: List[str]
    instructions_de_ma_recette: List[str]
    image_base64: str

    # Valider les champs texte
    @field_validator('nom_de_ma_recette', 'type_de_ma_recette', mode='before')
    @classmethod
    def champs_texte_vides(cls, v, info):
        if isinstance(v, str) and not v.strip():
            raise ValueError(f"{info.field_name} ne doit pas être vide")
        return v

    # Valider le temps (qui est un entier)
    @field_validator('temps_de_ma_recette', mode='before')
    @classmethod
    def valider_temps(cls, v):
        if isinstance(v, str) and not v.strip():
            raise ValueError("temps_de_ma_recette ne doit pas être vide")
        try:
            return int(v)
        except (ValueError, TypeError):
            raise ValueError("temps_de_ma_recette doit être un nombre entier")

    # Valider l'image
    @field_validator('image_base64')
    @classmethod
    def verifier_base64(cls, v):
        if not v.strip():
            raise ValueError("image_base64 ne doit pas être vide")
        if not v.startswith("data:image"):
            raise ValueError("Image non valide. Elle doit être encodée en base64 et commencer par 'data:image'.")
        return v

    # Valider les listes non vides et les éléments non vides
    @model_validator(mode="after")
    def valider_listes_non_vides(self) -> "RecetteWebSocket":
        if not self.ingredients_de_ma_recette:
            raise ValueError("La liste d'ingrédients ne doit pas être vide")
        
        if not self.instructions_de_ma_recette:
            raise ValueError("La liste d'instructions ne doit pas être vide")

        # Vérifier qu'aucun élément n'est vide
        for i, ingredient in enumerate(self.ingredients_de_ma_recette):
            if not isinstance(ingredient, str) or not ingredient.strip():
                raise ValueError(f"Ingrédient {i+1} est vide ou invalide")

        for i, instruction in enumerate(self.instructions_de_ma_recette):
            if not isinstance(instruction, str) or not instruction.strip():
                raise ValueError(f"Instruction {i+1} est vide ou invalide")

        return self