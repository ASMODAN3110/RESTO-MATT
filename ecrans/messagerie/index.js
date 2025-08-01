import { View, Text , Image, TouchableOpacity ,ScrollView , TextInput } from 'react-native'
import React , {useState} from 'react'
import Mon_Header from '../../composantes/header';
import styles from './style';
import Mon_Inbox from '../../composantes/mon_inbox';
import Mon_Tableau_De_Toutes_Mes_Conversation from '../../FakeData/discussion';
import Mon_Input from '../../composantes/input';

const Messagerie = ({navigation}) => {

  const titre_de_mon_header = "Messagerie" ; 
  const Mon_Lien = "Ma_Conversation"

  const input_recherche_du_client = {

    marginTop : "" ,
    maxWidth : "98%" ,
    marginLeft : "1%" , 
    borderColor : "green" ,
    placeholder : "Rechercher" ,
    couleur_du_texte : "gray" , 
    couleur_du_label : "" ,
    label : "" ,

  }


  return (

    <View style = {styles.Ma_page}>

       <Mon_Header titre_de_mon_header = {titre_de_mon_header} navigation={navigation} />

       <ScrollView contentContainerStyle = {styles.Ma_ScrollView}>

          <Mon_Input mon_input={input_recherche_du_client}/>

          <Mon_Inbox Mon_Lien = {Mon_Lien} Mon_Tableau_De_Toutes_Mes_Conversation = {Mon_Tableau_De_Toutes_Mes_Conversation} navigation = {navigation}/>
       
       </ScrollView>
      
    </View>

  )
}

export default Messagerie