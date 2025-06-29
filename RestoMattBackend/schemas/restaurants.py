
from pydantic import BaseModel

class RestaurantCreate(BaseModel) :

    nom : str
    mot_de_passe : str