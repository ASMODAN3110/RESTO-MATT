import React from 'react'
import Mon_Header from '../../composantes/header'
import { View, Text , Image , TouchableOpacity , ScrollView} from 'react-native'
import styles from './style';
import Photo_Titre from '../../composantes/photo_titre';
import Cadre_Informatif from '../../composantes/cadre_informatif';





const Dashboard = () => {

  const titre_de_mon_header = "Accueil" ;

  const img1_lien = require('../../assets/jpg/recette.jpg') ;
  const img1_titre = 'Recette'  ;

  const img2_lien = require('../../assets/jpg/mood.jpg') ;
  const img2_titre = 'Mood'  ;

  const img3_lien = require('../../assets/jpg/historique.jpg') ;
  const img3_titre = 'Historique'  ;

  const cadre1 = {

    titre : 'Livraisons' ,
    image : require('../../assets/jpg/livraison_en_cours.jpg') ,
    statut : 'En Cours' ,
    quantite : 5 ,



  } ;

  const cadre2 = {

    titre : 'Livraisons' ,
    image : require('../../assets/jpg/entente_de_prise_par_un_livreur.jpg') ,
    statut : 'Non Prise en Charge' ,
    quantite : 5 ,



  } ;

  const cadre3 = {

    titre : 'Livraisons' ,
    image : require('../../assets/jpg/deja_livre.jpg') ,
    statut : 'Déjà Livré' ,
    quantite : 5 ,



  } ;

  const cadre4 = {

    titre : 'Livraisons' ,
    image : require('../../assets/jpg/livraison_total.jpg') ,
    statut : 'Total' ,
    quantite : 5 ,



  } ;

  const cadre5 = {

    titre : 'Commandes' ,
    image : require('../../assets/jpg/commande_en_attente.jpg') ,
    statut : 'En Attentes' ,
    quantite : 5 ,



  } ;


  const cadre6 = {

    titre : 'Commandes' ,
    image : require('../../assets/jpg/commande_refuse.jpg') ,
    statut : 'Refusées' ,
    quantite : 5 ,



  } ;

  const cadre7 = {

    titre : 'Commandes' ,
    image : require('../../assets/jpg/commande_valide.jpg') ,
    statut : 'Validées' ,
    quantite : 5 ,



  } ;

  const cadre8 = {

    titre : 'Commandes' ,
    image : require('../../assets/jpg/commande_total.jpg') ,
    statut : 'Total' ,
    quantite : 5 ,



  } ;






  return (
     
   
        
      <View style = {styles.Ma_Page}>

        <Mon_Header titre_de_mon_header = {titre_de_mon_header}/>

        <ScrollView contentContainerStyle={styles.Ma_Scrolliview} >

          <View style = {styles.Navigation_Rapide}>

              <Photo_Titre lien = {img1_lien} titre={img1_titre}/>
              <Photo_Titre lien = {img2_lien} titre={img2_titre}/>
              <Photo_Titre lien = {img3_lien} titre={img3_titre}/>


          </View>

          <Cadre_Informatif FirstCard = {cadre1} SecondCard = {cadre2}/>
          <Cadre_Informatif FirstCard = {cadre3} SecondCard = {cadre4}/>
          <Cadre_Informatif FirstCard = {cadre5} SecondCard = {cadre6}/>
          <Cadre_Informatif FirstCard = {cadre7} SecondCard = {cadre8}/>



        </ScrollView>

        


      </View>
    

 

   
     
  )


}

export default Dashboard