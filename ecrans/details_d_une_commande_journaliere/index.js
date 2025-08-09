import { View, Text , Image } from 'react-native'
import React , { useEffect } from 'react'
import Titre_D_Un_Header from '../../composantes/titre_d_un_header'
import styles from './style'
import Afficheur_De_Plat_D_Une_Commande from '../../composantes/afficheur_de_plat_d_une_commande'
import Label_Texte from '../../composantes/label_texte'
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image'
import { Activeur_De_L_Envoi_De_L_Etat_De_La_Commande } from './controlleur'

const  Affiche_Une_Commande = ({navigation,route}) => {

  const Ma_Commande_Journaliere = route.params.Ma_Commande_Journaliere
  const mon_code_de_couleur = '#397655' 

  const {

    Le_Message_Du_Serveur ,
    set_Le_Message_Du_Serveur ,
    set_identifiant_de_la_commande ,
    set_id_de_la_redistribution , 
    bouton_accepter_la_commande ,
    bouton_refuser_la_commande ,
    Accepter_La_Commande , 
    Refuser_La_Commande ,
     
  } = Activeur_De_L_Envoi_De_L_Etat_De_La_Commande({navigation})
  
  // identifiant_de_la_commande
  // Déplacer la mise à jour de l'identifiant ici
  useEffect(() => {
    set_identifiant_de_la_commande(Ma_Commande_Journaliere["identifiant_de_la_commande"]);
    set_id_de_la_redistribution(Ma_Commande_Journaliere["id_de_la_redistribution"])
  }, [Ma_Commande_Journaliere]);

  return (

    <View style = {styles.Ma_Page}>

        <Titre_D_Un_Header navigation = {navigation} mon_titre = {Ma_Commande_Journaliere['nom_du_client']} mon_code_de_couleur = {mon_code_de_couleur} />
        
        <Afficheur_De_Plat_D_Une_Commande navigation={navigation} Liste_De_Plat = {Ma_Commande_Journaliere['liste_des_plats']} />


        {Ma_Commande_Journaliere['etat_de_la_commande'] === 'En Attente' && (
          <View style={styles.Aligneur_De_Bouton}>
            <Mon_Bouton_Sans_Image mon_bouton={bouton_refuser_la_commande} onPress={Refuser_La_Commande} />
            <Mon_Bouton_Sans_Image mon_bouton={bouton_accepter_la_commande} onPress={Accepter_La_Commande} />
          </View> 
        )} 

       
        <Label_Texte Mon_Texte_A_Afficher = {"Code De Livraison : " + Ma_Commande_Journaliere.mot_de_passe} />

    </View>

  )
  
}

export default Affiche_Une_Commande