import { View, Text } from 'react-native'
import React from 'react'
import styles from './style'

const Ma_Discussion = ({route}) => {

  const ma_conversation_specifique = route.params.Ma_Conversation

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

    </View>

  )

}

export default Ma_Discussion