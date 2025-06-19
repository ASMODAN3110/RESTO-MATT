import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'

const Lien_Texte = ({mon_lien}) => {
  return (
    <View>

      <TouchableOpacity>

        <Text style = {[{color : mon_lien.couleur_du_texte}]} >{mon_lien.texte}</Text>

      </TouchableOpacity>
      

    </View>
  )
}

export default Lien_Texte