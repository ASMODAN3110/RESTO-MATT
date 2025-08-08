import { Text, TouchableOpacity } from 'react-native'
import React from 'react'


const Mon_Bouton_Sans_Image = ({mon_bouton , onPress}) => { 

  return (

    <TouchableOpacity onPress={onPress} style = {[{width : mon_bouton.largeur} , {borderRadius : 80} , {backgroundColor : mon_bouton.couleur} , {paddingTop : "2.5%"} , {paddingBottom : "2.5%"} , {alignItems : "center"}  , {marginLeft : "5%"} ,{ marginTop: '2.5%' }, { marginBottom: '2.5%' } ]  }>
       <Text style = {[{color : mon_bouton.couleur_du_texte}]}>{mon_bouton.texte}</Text>
    </TouchableOpacity>

  )

}

export default Mon_Bouton_Sans_Image