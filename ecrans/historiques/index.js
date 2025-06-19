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

  const icone = {

    calendrier : <Icon name="calendar-alt" size={24} color="#555" /> ,
    personne :   <Icon name="user" size={24} color="#555" /> ,

  } ; 



  return (

    <View style={styles.Ma_Page}>

      <Mon_Header titre_de_mon_header = {titre_de_mon_header}/>
      
      <Bouton_Icone icone={icone} />
      <FlatList data={tableau_de_plat}  keyExtractor={item=>item.id}
     
        contentContainerStyle={styles.Ma_FlatList}

        renderItem = { ({item})=>{
            
          return <Cadre_Commande_Info Une_Commande_Specifique = {item} navigation={navigation}/>; 
        

        }



        }

      />

      
    </View>

  )
}

export default Historiques