import { View, Text , TouchableOpacity , Image } from 'react-native'
import React from 'react'
import styles from './style'

const Photo_Titre = ({lien,titre}) => {

  return (


    <TouchableOpacity style={styles.Cadre}>

            
        <Image source={lien} style={styles.Photo}/>
        <Text style={styles.Texte} >{titre}</Text>


    </TouchableOpacity>



  )

}

export default Photo_Titre