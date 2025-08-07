import { View, Text , Image } from 'react-native'
import React from 'react'
import Titre_D_Un_Header from '../../composantes/titre_d_un_header'
import styles from './style'
import Afficheur_De_Plat_D_Une_Commande from '../../composantes/afficheur_de_plat_d_une_commande'
import Label_Texte from '../../composantes/label_texte'

const  Affiche_Une_Commande = ({navigation,route}) => {

  const Ma_Commande_Journaliere = route.params.Ma_Commande_Journaliere
  const mon_code_de_couleur = '#397655' 

  return (

    <View style = {styles.Ma_Page}>

        <Titre_D_Un_Header navigation = {navigation} mon_titre = {Ma_Commande_Journaliere['nom_du_client']} mon_code_de_couleur = {mon_code_de_couleur} />
        
        <Afficheur_De_Plat_D_Une_Commande navigation={navigation} Liste_De_Plat = {Ma_Commande_Journaliere['liste_des_plats']} />

        <Label_Texte Mon_Texte_A_Afficher = {"Code De Livraison : "+Ma_Commande_Journaliere.mot_de_passe} />

    </View>

  )
  
}

export default Affiche_Une_Commande