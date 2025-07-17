import { View, Text } from 'react-native'
import React, { useCallback } from 'react'
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image'
import styles from './style';
import { controlleur } from './controlleur';

const Page_De_Creation_Des_Donnees = ({navigation}) => {

  const {

    Le_Message_Du_Serveur ,
    set_Le_Message_Du_Serveur , 
    enregistrer ,

  } = controlleur(navigation = {navigation})

  const bouton_enregistrer = {
    largeur: '80%',
    couleur: 'green',
    couleur_du_texte: 'white',
    texte: '                                                                ',
  };

  return (

    <View style = {styles.Container_Du_Bouton}>
      <Text> {Le_Message_Du_Serveur}</Text>
      <Mon_Bouton_Sans_Image style = {styles.Mon_Bouton} mon_bouton={bouton_enregistrer}  onPress={enregistrer}/>
    </View>

  )

}

export default Page_De_Creation_Des_Donnees