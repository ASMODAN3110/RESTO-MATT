import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'

const Mon_Bouton_Sans_Image = ({mon_bouton , onPress}) => {

  return (

    <View style = {styles.bouton}>

     <TouchableOpacity onPress={onPress} style = {[{maxWidth : mon_bouton.largeur} , {borderRadius : 80} , {backgroundColor : mon_bouton.couleur} , {paddingTop : "2.5%"} , {paddingBottom : "2.5%"} , {alignItems : "center"}  , {marginLeft : "5%"}  ]  }>
       <Text style = {[{color : mon_bouton.couleur_du_texte}]}>{mon_bouton.texte}</Text>
     </TouchableOpacity>

    </View>
   

  )

}

export default Mon_Bouton_Sans_Image