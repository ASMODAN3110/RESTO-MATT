import { View, Text } from 'react-native'
import React from 'react'
import styles from './style'
import Mon_Input from '../input'
import Mon_Bouton_Sans_Image from '../bouton_sans_image'

const Ma_Discussion = ({route}) => {

  const ma_conversation_specifique = route.params.Ma_Conversation

  const input_envoi_d_un_message = {

    marginTop : "" ,
    maxWidth : "80%" ,
    marginLeft : "" , 
    borderColor : "green" ,
    placeholder : "  Ton Message ... " ,
    couleur_du_texte : "gray" , 
    couleur_du_label : "" ,
    label : "" ,

  }

  const bouton_d_envoi = {


    largeur : "10%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "+" ,

  }

  return (

    <View style={styles.Ma_Page}>

      {ma_conversation_specifique.Conversation.map((les_caracteristiques_de_mon_message, indexmsg) => (

        <View key={indexmsg} style={[
          styles.Container_Du_Message,
          les_caracteristiques_de_mon_message.type === 'client'
            ? styles.MessageEnvoye
            : styles.MessageRecu
        ]}>

          <Text style={styles.Mon_Message}>
            {les_caracteristiques_de_mon_message.message}
          </Text>

        </View>

      ))}

        <View style = {styles.Container_Envoyeur_De_Message}>

            <Mon_Input mon_input={input_envoi_d_un_message}/>

        </View>

       
       
    </View>

  )

}

export default Ma_Discussion