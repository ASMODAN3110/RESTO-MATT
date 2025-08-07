import { View, Text } from 'react-native'
import React from 'react'
import styles from './style'

const Label_Texte = ({Mon_Texte_A_Afficher}) => {
  return (
    <View style = {styles.Container_De_Mon_Texte}>
      <Text style = {styles.Texte} >{Mon_Texte_A_Afficher}</Text>
    </View>
  )
}

export default Label_Texte