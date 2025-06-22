import { View, Text , TouchableOpacity , Image } from 'react-native'
import React from 'react'
import styles from './style'

const Bouton_Photo_Titre = ({Mon_Tableau_De_Bouton_Titre}) => {

  return (

    <View style = {styles.Container_Cadre}>

      {Mon_Tableau_De_Bouton_Titre.map( (Mon_Bouton_Titre,indexMBT) =>(

        <TouchableOpacity key = {indexMBT} style={styles.Cadre}>
    
          <Image source={Mon_Bouton_Titre.lien} style={styles.Photo}/> 
          <Text style={styles.Texte} >{Mon_Bouton_Titre.titre}</Text>

        </TouchableOpacity>

      ))}



    </View>
 


  )

}

export default Bouton_Photo_Titre