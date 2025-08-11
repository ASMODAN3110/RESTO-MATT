import { View, Text } from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import { ScrollView } from 'react-native-gesture-handler';
import Cadre_D_Une_Stat from '../../composantes/cadre_d_une_stat';
import { Activeur_De_La_Recherche_D_Info_Statistiques } from './controlleur';


const Statistiques = ({navigation}) => {
  
  
  const titre_de_mon_header = "Statistiques" ;

  const {
    Le_Message_Du_Serveur,
    set_Le_Message_Du_Serveur,
    Mon_Total_De_Commande ,
    Mon_Total_De_Commande_Valider ,
    Mon_Total_De_Commande_Refuser ,
    Mon_Total_De_Plat_Vendu ,
    Mon_Total_D_Argent ,
  
  } = Activeur_De_La_Recherche_D_Info_Statistiques({navigation})

  const Mon_Tableau_De_Stats = [

    {
      "titre" : "commandes" ,
      "nombre" : Mon_Total_De_Commande_Refuser ,
      "description" : "refusées"
    } , 

    {
      "titre" : "commandes" ,
      "nombre" : Mon_Total_De_Commande_Valider ,
      "description" : "acceptées"
    } , 

    {
      "titre" : "commandes" ,
      "nombre" :  Mon_Total_De_Commande ,
      "description" : "total"
    } , 

    {
      "titre" : "plats" ,
      "nombre" :  Mon_Total_De_Plat_Vendu ,
      "description" : "vendus"
    } , 

    {
      "titre" : "argent" ,
      "nombre" :  Mon_Total_D_Argent ,
      "description" : "gagné en fcfa"
    } , 

  ]

  return (

      <View style = {styles.Ma_Page}>

        <Mon_Header titre_de_mon_header = {titre_de_mon_header} navigation={navigation}/>

        <ScrollView style={styles.Ma_ScrollView}>

         <Cadre_D_Une_Stat Mon_Tableau_De_Stats = {Mon_Tableau_De_Stats}/>

        </ScrollView>

      </View>
      

  )

}

export default Statistiques