import { View, Text } from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header'


const Statistiques = ({navigation}) => {
  
  
  const titre_de_mon_header = "Statistiques" ;

  return (

   
      <Mon_Header titre_de_mon_header = {titre_de_mon_header} navigation={navigation}/>
    

  )

}

export default Statistiques