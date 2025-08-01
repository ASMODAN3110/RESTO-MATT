import { View, Text , Image , FlatList, TouchableOpacity} from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header'

import styles from './style';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Cadre_Commande_Info from '../../composantes/cadre_de_commande_info';
import Bouton_Icone from '../../composantes/icone_bouton';
import tableau_de_plat from '../../FakeData/historiques';
// Ou d'autres packs : MaterialIcons, Feather, etc.


const Historiques = ({navigation}) => {

  const titre_de_mon_header = "Historiques" ;

  const Mon_Tableau_D_Icone = [

    <Icon name="calendar-alt" size={24} color="#555" /> ,
    <Icon name="user" size={24} color="#555" /> ,

  ] ; 



  return (

    <View style={styles.Ma_Page}>

      <Mon_Header titre_de_mon_header = {titre_de_mon_header} navigation={navigation}/>
      
      <Bouton_Icone Mon_Tableau_D_Icone = {Mon_Tableau_D_Icone} />
    
            
      <Cadre_Commande_Info tableau_de_plat = {tableau_de_plat} navigation={navigation}/>


    </View>

  )
}

export default Historiques