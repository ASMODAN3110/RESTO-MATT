import { View, Text, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import styles from './style';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fr'; // Pour avoir les libellés en français

dayjs.extend(relativeTime);
dayjs.locale('fr'); // Activation du français

// Fonction pour parser votre format de date personnalisé
const parseCustomDate = (dateStr) => {
  // Transforme "2025-05-03 14H48" en "2025-05-03 14:48"
  return dayjs(dateStr.replace('H', ':'));
};

const Mon_Inbox = ({ Mon_Lien, Mon_Tableau_De_Toutes_Mes_Conversation , navigation }) => {
  return (
    <View>
      {Mon_Tableau_De_Toutes_Mes_Conversation.map((Ma_Conversation,index_conversation) =>(
        <TouchableOpacity  key = {index_conversation} onPress={() => { navigation.navigate(Mon_Lien,{Ma_Conversation}); }}>
        
            <View style={styles.Ma_conversation}>
              <View style={styles.Mon_Inbox}>
                <View style={styles.Container_Photo}>
                  <Image source={Ma_Conversation.Image_Du_Client} style={styles.Photo} />
                </View>

                <View style={styles.Le_Texte}>
                  <Text style={styles.Son_Nom}>{Ma_Conversation.Nom_Du_Client}</Text>
                  <Text style={styles.Dernier_Message}>
                      {Ma_Conversation.Conversation[Ma_Conversation.Conversation.length - 1].message.slice(0,10) + " ... "}
                  </Text>
                </View>
              </View>

              <View style={styles.Container_Heure}>
                <Text style={styles.Heure}> {parseCustomDate(Ma_Conversation.Conversation[Ma_Conversation.Conversation.length - 1].date).fromNow()}</Text>
                <Text></Text>
              </View>
            </View>
      
        </TouchableOpacity>
      ))}
    
    </View>

  );
};

export default Mon_Inbox;
