import { View, Text } from 'react-native'
import React , {useEffect} from 'react'
import styles from './style'
import Ma_Discussion from '../../composantes/ma_discussion'
import Titre_D_Un_Header from '../../composantes/titre_d_un_header'

const Ma_Conversation = ({navigation,route}) => {

  
  const ma_conversation_specifique = route.params.Ma_Conversation

  const mon_code_de_couleur = '#397655' 
  

  return (

    <View style={styles.Ma_Page}>

      <Titre_D_Un_Header navigation = {navigation} mon_titre = {ma_conversation_specifique.Nom_Du_Client} mon_code_de_couleur = {mon_code_de_couleur} />

      <Ma_Discussion route = {route}/>
      
    </View>


  )
  
}

export default Ma_Conversation