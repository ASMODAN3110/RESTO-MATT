import { View} from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Options from '../../composantes/options';
import { ScrollView } from 'react-native-gesture-handler';



const Page_De_Navigation = ({navigation}) => {

  const titre_de_mon_header = "Options" ;

  const Mon_Tableau_D_Options = [
   

    {

      lien_de_ma_page : 'Historiques' ,
      titre : 'Historiques' ,
      mon_image : require('../../assets/jpg/mon_historique.jpg') ,
      ma_description : 'Revoir mes Commandes' ,

    } ,

    {

      lien_de_ma_page : 'Creation_D_Un_Plat' ,
      titre : 'Créer les Plats' ,
      mon_image : require('../../assets/jpg/creation_de_plat.jpg') ,
      ma_description : 'Ajouter un Plat' ,
    
    } ,

    /*{

      lien_de_ma_page : 'Gestion_De_Mood' ,
      titre : 'Support' ,
      mon_image : require('../../assets/jpg/contactadmin.jpg') ,
      ma_description : 'Besoin d’Aide' ,

    } ,*/

    /*{

      lien_de_ma_page : 'Gestion_De_Mood' ,
      titre : 'Suggestions' ,
      mon_image : require('../../assets/jpg/suggestions.jpg') ,
      ma_description : 'Ton Avis Compte' ,
   
    } , */

     /* {

      lien_de_ma_page : 'Messagerie' ,
      titre : 'Messagerie' ,
      mon_image : require('../../assets/jpg/messagerie.jpg') ,
      ma_description : 'Discuter Maintenant' ,

    } , */

     /* {

      lien_de_ma_page : 'Gestion_De_Mood' ,
      titre : 'Gérer les Plats' ,
      mon_image : require('../../assets/jpg/gestion_des_plats.jpg') ,
      ma_description : 'Organiser mes Plats' ,

    } ,*/

    /*
    {

      lien_de_ma_page : 'Gestion_De_Mood' ,
      titre : 'Gérer Les Moods' ,
      mon_image : require('../../assets/jpg/gestion_de_mood.jpg') ,
      ma_description : 'Voir les Moments' ,
    
    } ,

    {

      lien_de_ma_page : 'Creation_De_Mood' ,
      titre : 'Créer un Mood' ,
      mon_image : require('../../assets/jpg/creation_de_mood.jpg') ,
      ma_description : 'Partager un   Instant' ,
    
    } ,

    {

      lien_de_ma_page : 'Gestion_Des_Recettes' ,
      titre : 'Gérer les Recettes' ,
      mon_image : require('../../assets/jpg/gestion_des_recettes.jpg') ,
      ma_description : 'Mes Recettes' ,
    
    } ,

    {

      lien_de_ma_page : 'Creation_D_Une_Recette' ,
      titre : 'Créer les Recettes' ,
      mon_image : require('../../assets/jpg/creer_une_recette.jpg') ,
      ma_description : 'Composer une Recette' ,

    } , 
     
    */

  ]

  return (
      

      <View style = {styles.Ma_Page}>

        <Mon_Header titre_de_mon_header = {titre_de_mon_header} navigation={navigation}/>

        <ScrollView contentContainerStyle={styles.Ma_Scrolliview}>
          
          <Options navigation={navigation} Mon_Tableau_D_Options = {Mon_Tableau_D_Options}  />
         
        </ScrollView>
          
      </View>
   
     

  )

}

export default Page_De_Navigation