import { View} from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Options from '../../composantes/options';
import { ScrollView } from 'react-native-gesture-handler';



const Page_De_Navigation = ({navigation}) => {

 const titre_de_mon_header = "Options" ;

  const cadre1 = {

    lien_de_ma_page : 'Gestion_De_Mood' ,
    titre : 'Gérer Les Moods' ,
    mon_image : require('../../assets/jpg/gestion_de_mood.jpg') ,
    ma_description : 'Voir les Moments' ,
   



  } ;

  const cadre2 = {

    lien_de_ma_page : 'Creation_De_Mood' ,
    titre : 'Créer un Mood' ,
    mon_image : require('../../assets/jpg/creation_de_mood.jpg') ,
    ma_description : 'Partager un   Instant' ,
   



  } ;

  const cadre3 = {

    lien_de_ma_page : 'Messagerie' ,
    titre : 'Messagerie' ,
    mon_image : require('../../assets/jpg/messagerie.jpg') ,
    ma_description : 'Discuter Maintenant' ,
   



  } ;


  const cadre4 = {

    lien_de_ma_page : 'Historiques' ,
    titre : 'Historiques' ,
    mon_image : require('../../assets/jpg/mon_historique.jpg') ,
    ma_description : 'Revoir mes Commandes' ,
   



  } ;

  const cadre5 = {

    lien_de_ma_page : 'Gestion_De_Mood' ,
    titre : 'Gérer les Plats' ,
    mon_image : require('../../assets/jpg/gestion_des_plats.jpg') ,
    ma_description : 'Organiser mes Plats' ,
   



  } ;

  const cadre6 = {

    lien_de_ma_page : 'Gestion_Des_Recettes' ,
    titre : 'Gérer les Recettes' ,
    mon_image : require('../../assets/jpg/gestion_des_recettes.jpg') ,
    ma_description : 'Mes Recettes' ,
   



  } ;

  const cadre7 = {

    lien_de_ma_page : 'Creation_D_Un_Plat' ,
    titre : 'Créer les Plats' ,
    mon_image : require('../../assets/jpg/creation_de_plat.jpg') ,
    ma_description : 'Ajouter un Plat' ,
   



  } ;

  const cadre8 = {

    lien_de_ma_page : 'Creation_D_Une_Recette' ,
    titre : 'Créer les Recettes' ,
    mon_image : require('../../assets/jpg/creer_une_recette.jpg') ,
    ma_description : 'Composer une Recette' ,
   



  } ;

  const cadre9 = {

    lien_de_ma_page : 'Gestion_De_Mood' ,
    titre : 'Support' ,
    mon_image : require('../../assets/jpg/contactadmin.jpg') ,
    ma_description : 'Besoin d’Aide' ,
   



  } ; 

   const cadre10 = {

    lien_de_ma_page : 'Gestion_De_Mood' ,
    titre : 'Suggestions' ,
    mon_image : require('../../assets/jpg/suggestions.jpg') ,
    ma_description : 'Ton Avis Compte' ,
   



  } ;

 


  return (
      

      <View style = {{backgroundColor:"white"}}>

        
        <Mon_Header titre_de_mon_header = {titre_de_mon_header}/>

        <ScrollView contentContainerStyle={styles.Ma_Scrolliview}>
          
          <Options navigation={navigation} FirstOption = {cadre1} SecondOption = {cadre2}/>
          <Options navigation={navigation} FirstOption = {cadre3} SecondOption = {cadre4}/>
          <Options navigation={navigation} FirstOption = {cadre5} SecondOption = {cadre6}/>
          <Options navigation={navigation} FirstOption = {cadre7} SecondOption = {cadre8}/>
          <Options navigation={navigation} FirstOption = {cadre9} SecondOption = {cadre10}/>
         
        </ScrollView>
        
           
         

          
      </View>
   
     

  )

}

export default Page_De_Navigation