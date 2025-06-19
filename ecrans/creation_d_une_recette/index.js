import { View, Text , ScrollView } from 'react-native'
import React , {useState} from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Mon_Input from '../../composantes/input';
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image';
import Ajout_Bouton_Photo from '../../composantes/bouton_d_ajout_photo';



const Creation_D_Une_Recette = () => {

  const titre_de_mon_header = "Recettes" ;
  

  const [texte,setTexte] = useState(0)

  const input_nom_de_ma_recette = {

    marginTop : "" ,
    maxWidth : "90%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    texte : texte , 
    setTexte : setTexte , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "gray" ,
    label : "Nom" ,

  }

  const input_type_de_ma_recette = {

    marginTop : "5%" ,
    maxWidth : "100%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    texte : texte , 
    setTexte : setTexte , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "gray" ,
    label : "Type" ,

  }

  const input_temps_de_preparation = {

    marginTop : "5%" ,
    maxWidth : "100%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    texte : texte , 
    setTexte : setTexte , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "gray" ,
    label : "Temps" ,

  }

  const input_ingredient1 = {

    marginTop : "1%" ,
    maxWidth : "40%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    texte : texte , 
    setTexte : setTexte , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "" ,
    label : "" ,

  }

  const input_ingredient2 = {

    marginTop : "1" ,
    maxWidth : "40%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    texte : texte , 
    setTexte : setTexte , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "" ,
    label : "" ,

  }

  const bouton_ajout_ingredient = {


    largeur : "10%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "+" ,

  }

  const input_instruction = {

    marginTop : "1" ,
    maxWidth : "90%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "1." ,
    texte : texte , 
    setTexte : setTexte , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "gray" ,
    label : "Instructions" ,

  }

  const bouton_ajout_d_etape = {


    largeur : "10%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "+" ,

  }

  const bouton_d_enregistrement = {


    largeur : "90%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "Enregistrer" ,

  }

  

  return (
    <View style = {styles.Ma_Page}>

      <Mon_Header titre_de_mon_header = {titre_de_mon_header} />

      <ScrollView>

        <View style = {styles.Toute_Ma_Page}>

            <Mon_Input mon_input={input_nom_de_ma_recette}/>

            <View style = {styles.Container_Alignement}>

              <View style = {styles.FirstElement}>

                <Mon_Input mon_input={input_type_de_ma_recette}/>
                <Mon_Input mon_input={input_temps_de_preparation}/>

              </View>

              <View>

                <Ajout_Bouton_Photo/>

              </View>

            </View>


            <Text style = {styles.Titre_Ingredient}>Ingrédients</Text>
            <Mon_Input mon_input={input_ingredient1}/>
            <Mon_Input mon_input={input_ingredient2}/>
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_ajout_ingredient} />
            <Mon_Input mon_input={input_instruction}/>
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_ajout_d_etape} />
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_d_enregistrement} />
          
        </View>

      </ScrollView>
      
      
      
 
    </View>
  )
}

export default Creation_D_Une_Recette