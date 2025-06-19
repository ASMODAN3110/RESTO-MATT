import { View, Text , Image, TouchableOpacity } from 'react-native'
import React , {useState} from 'react'
import styles from './style'
import Mon_Input from '../../composantes/input'
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image'
import { ScrollView } from 'react-native-gesture-handler'


const Page_De_Connexion = () => {

  const [texte_nom_du_restaurant,setTexte_nom_du_restaurant] = useState('')

  const input_nom_du_restaurant = {

    marginTop : "1%" ,
    maxWidth : "90%" ,
    marginLeft : "" , 
    borderColor : "green" ,
    placeholder : "Restaurant" ,
    texte : texte_nom_du_restaurant , 
    setTexte : setTexte_nom_du_restaurant , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "" ,
    label : "" ,

  }

  const [texte_mot_de_passe,setTexte_mot_de_passe] = useState('')

  const input_mot_de_passe = {

    marginTop : "1%" ,
    maxWidth : "90%" ,
    marginLeft : "" , 
    borderColor : "green" ,
    placeholder : "#############" ,
    texte : texte_mot_de_passe , 
    setTexte : setTexte_mot_de_passe , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "" ,
    label : "" ,

  }

  const bouton_se_connecter = {


    largeur : "80%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "Se Connecter" ,

  }
  

  return (

    <View style = {styles.Ma_Page} >

      <ScrollView style = {styles.Container_Composant_De_Ma_Page}>

          <View style = {styles.Container_Logo}>
            
            <Image style = {styles.Logo} source = {require("../../assets/jpg/MattLogo.jpg")}/>

          </View>

          <View style = {styles.Container_Titre_De_La_Page}>

            <Text style = {styles.Titre_De_La_Page}> CONNEXION </Text> 

          </View>

          <View style = {styles.Container_Des_Labels}>

            <Mon_Input mon_input={input_nom_du_restaurant}/>
            <Mon_Input mon_input={input_mot_de_passe}/>

            <View style = {styles.Container_Forget_Password}>

              <TouchableOpacity>
                <Text style = {styles.Forget_Password}>Mot de passe oublié ?</Text>
              </TouchableOpacity>

            </View>
            
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_se_connecter} />
          
            <View style = {styles.Container_Forget_Password}>

              <TouchableOpacity>
                 <Text style = {styles.Forget_Password}>Déjà Inscrit ?</Text>
              </TouchableOpacity>
               
            </View>

          </View>

      </ScrollView>

      

    </View>

  )
}

export default Page_De_Connexion