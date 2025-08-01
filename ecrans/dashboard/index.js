import React from 'react'
import Mon_Header from '../../composantes/header'
import { View, Text , Image , TouchableOpacity , ScrollView} from 'react-native'
import styles from './style';
import Bouton_Photo_Titre from '../../composantes/bouton_photo_titre';
import Cadre_Informatif from '../../composantes/cadre_informatif';
import { Activeur_De_La_Recherche_D_Info_Du_Tableau_De_Bord } from './controlleur';





const Dashboard = ({route,navigation}) => {

  const titre_de_mon_header = "Accueil" ;

  // const identifiant_du_restaurant = route.params.identifiant_du_restaurant // cette variable me permet d enregistrer l identifiant du restaurant
  // const nom_du_restaurant = route.params.nom_du_restaurant // j enregistre le nom du restaurant

  const {
  
    Le_Message_Du_Serveur,
    set_Le_Message_Du_Serveur,
    Mon_Tableau_De_Bord , 
    setMonTableauDeBord , 
    Mon_Total_De_Commande ,
    Mon_Total_De_Commande_Valider ,
    Mon_Total_De_Commande_Refuser ,
    Mon_Total_De_Commande_En_Attente ,
    Mon_Total_De_Livraison ,
    Mon_Total_De_Livraison_Livrer ,
    Mon_Total_De_Livraison_En_Cours ,
    Mon_Total_De_Livraison_Non_Pris_En_Charge ,

  
  } = Activeur_De_La_Recherche_D_Info_Du_Tableau_De_Bord({navigation})

  const Mon_Tableau_De_Bouton_Titre = [

    {

      lien : require('../../assets/jpg/recette.jpg') ,
      titre : 'Recette'  ,
      lien_de_ma_page : 'Gestion_Des_Recettes' ,

    } ,

    {

      lien : require('../../assets/jpg/mood.jpg') ,
      titre : 'Mood'  ,
      lien_de_ma_page : 'Gestion_De_Mood' ,

    } ,

    {

      lien : require('../../assets/jpg/historique.jpg') ,
      titre : 'Historique'  ,
      lien_de_ma_page : 'Historiques' ,

    } ,

    


  ]

  const Mon_Tableau_De_Cadre = [

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/livraison_en_cours.jpg') ,
      statut : 'En Cours' ,
      quantite : Mon_Total_De_Livraison_En_Cours ,

    } ,

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/entente_de_prise_par_un_livreur.jpg') ,
      statut : 'Non Prise en Charge' ,
      quantite : Mon_Total_De_Livraison_Non_Pris_En_Charge ,

    } ,

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/deja_livre.jpg') ,
      statut : 'Déjà Livré' ,
      quantite : Mon_Total_De_Livraison_Livrer ,

    } ,

    {

      titre : 'Livraisons' ,
      image : require('../../assets/jpg/livraison_total.jpg') ,
      statut : 'Total' ,
      quantite : Mon_Total_De_Livraison ,

    } , 

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_en_attente.jpg') ,
      statut : 'En Attentes' ,
      quantite : Mon_Total_De_Commande_En_Attente ,

    } ,

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_refuse.jpg') ,
      statut : 'Refusées' ,
      quantite : Mon_Total_De_Commande_Refuser ,

    } ,

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_valide.jpg') ,
      statut : 'Validées' ,
      quantite : Mon_Total_De_Commande_Valider ,

    } ,

    {

      titre : 'Commandes' ,
      image : require('../../assets/jpg/commande_total.jpg') ,
      statut : 'Total' ,
      quantite : Mon_Total_De_Commande ,

    } ,

  ]

  
  return (
     
   
        
      <View style = {styles.Ma_Page}>


        <Mon_Header titre_de_mon_header = {titre_de_mon_header} navigation={navigation}/>
 
        <ScrollView contentContainerStyle={styles.Ma_Scrolliview} >

          <View style = {styles.Navigation_Rapide}>

            <Bouton_Photo_Titre Mon_Tableau_De_Bouton_Titre = {Mon_Tableau_De_Bouton_Titre} navigation={navigation} />

          </View>

          <Cadre_Informatif Mon_Tableau_De_Cadre = {Mon_Tableau_De_Cadre} />
         
        </ScrollView>

        


      </View>
    

 

   
     
  )


}

export default Dashboard