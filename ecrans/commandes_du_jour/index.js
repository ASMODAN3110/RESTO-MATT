import { View, Text } from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header'

const Commandes_Du_Jour = ({navigation}) => {
 
  const titre_de_mon_header = "Commandes Journalière" ;

  return (

     <View>
       <Mon_Header titre_de_mon_header = {titre_de_mon_header} navigation={navigation}/>
       <Text>ceci est ma page de commande du jour</Text>
     </View>
     
    

  )

}

export default  Commandes_Du_Jour