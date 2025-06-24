import { View, Image } from 'react-native'
import React from 'react'
import styles from './style'

const Afficheur_De_Logo = ({Image_Du_Logo}) => {

  return (

    <View style = {styles.Mon_Container_Logo}>

     <Image style = {styles.Mon_Logo} source = {Image_Du_Logo}/>
        
    </View>

  )

}

export default Afficheur_De_Logo