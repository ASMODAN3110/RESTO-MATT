import { View, Text , Image, TouchableOpacity ,ScrollView , TextInput } from 'react-native'
import React , {useState} from 'react'
import Mon_Header from '../../composantes/header';
import styles from './style';
import Mon_Inbox from '../../composantes/mon_inbox';
import Mon_Tableau_De_Toutes_Mes_Conversation from '../../FakeData/discussion';

const Messagerie = ({navigation}) => {

  const titre_de_mon_header = "Messagerie" ; 
  const Mon_Lien = "Ma_Conversation"
  const [texte,setTexte] = useState('')
 

  return (
    <View style = {styles.Ma_page}>

       <Mon_Header titre_de_mon_header = {titre_de_mon_header} />

      

       <ScrollView contentContainerStyle = {styles.Ma_ScrollView}>

          <TextInput

            style = {styles.Mon_Input}
            placeholder='Rechercher'
            value = {texte}
            onChange={setTexte}
            placeholderTextColor={"#999"}
           
      
          />

          <Mon_Inbox Mon_Lien = {Mon_Lien} Mon_Tableau_De_Toutes_Mes_Conversation = {Mon_Tableau_De_Toutes_Mes_Conversation} navigation = {navigation}/>
       
       </ScrollView>
      
    </View>
  )
}

export default Messagerie