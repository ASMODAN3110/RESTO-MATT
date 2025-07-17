import React from 'react'
import Mon_Header from '../../composantes/header'
import { View, Text , Image , TouchableOpacity , ScrollView} from 'react-native'
import styles from './style';
import Bouton_Photo_Titre from '../../composantes/bouton_photo_titre';
import Cadre_Informatif from '../../composantes/cadre_informatif';





const Dashboard = ({route}) => {

  const titre_de_mon_header = "Accueil" ;

  const identifiant_du_restaurant = route.params.identifiant_du_restaurant // cette variable me permet d enregistrer l identifiant du restaurant
  const nom_du_restaurant = route.params.nom_du_restaurant // j enregistre le nom du restaurant

  const Mon_Tableau_De_Bouton_Titre = [

    {

      lien : require('../../assets/jpg/recette.jpg') ,
      titre : 'Recette'  ,

    } ,

    {

      lien : require('../../assets/jpg/mood.jpg') ,
      titre : 'Mood'  ,

    } ,

    {

      lien : require('../../assets/jpg/historique.jpg') ,
      titre : 'Historique'  ,

    } ,

    


  ]

  const Mon_Tableau_De_Cadre = [

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/livraison_en_cours.jpg') ,
      statut : 'En Cours' ,
      quantite : 5 ,

    } ,

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/entente_de_prise_par_un_livreur.jpg') ,
      statut : 'Non Prise en Charge' ,
      quantite : 5 ,

    } ,

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/deja_livre.jpg') ,
      statut : 'Déjà Livré' ,
      quantite : 5 ,

    } ,

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/livraison_total.jpg') ,
      statut : 'Total' ,
      quantite : 5 ,

    } , 

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_en_attente.jpg') ,
      statut : 'En Attentes' ,
      quantite : 5 ,

    } ,

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_refuse.jpg') ,
      statut : 'Refusées' ,
      quantite : 5 ,

    } ,

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_valide.jpg') ,
      statut : 'Validées' ,
      quantite : 5 ,

    } ,

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_total.jpg') ,
      statut : 'Total' ,
      quantite : 5 ,

    } ,

  ]

  
  return (
     
   
        
      <View style = {styles.Ma_Page}>


        <Mon_Header titre_de_mon_header = {titre_de_mon_header}/>

        <ScrollView contentContainerStyle={styles.Ma_Scrolliview} >

          <View style = {styles.Navigation_Rapide}>

            <Bouton_Photo_Titre Mon_Tableau_De_Bouton_Titre = {Mon_Tableau_De_Bouton_Titre} />

          </View>

          <Cadre_Informatif Mon_Tableau_De_Cadre = {Mon_Tableau_De_Cadre} />
         
        </ScrollView>

        


      </View>
    

 

   
     
  )


}

export default Dashboard