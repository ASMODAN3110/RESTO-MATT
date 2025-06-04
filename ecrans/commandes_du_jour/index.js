import { View, Text } from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header'

const Commandes_Du_Jour = () => {
 
  const titre_de_mon_header = "Commandes Journalière" ;

  return (

   
      <Mon_Header titre_de_mon_header = {titre_de_mon_header}/>
    

  )

}

export default  Commandes_Du_Jour