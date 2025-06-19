import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  
  Container_Du_Message: {
    maxWidth: '80%',
    padding: 10,
    marginVertical: 5,
    borderRadius: 15,
  },

  MessageEnvoye: {
    backgroundColor: '#dcf8c6',  // vert clair WhatsApp
    alignSelf: 'flex-end',
    borderTopRightRadius: 0,
  },

  MessageRecu: {
    backgroundColor: '#ffffff',  // blanc pour reçu
    alignSelf: 'flex-start',
    borderTopLeftRadius: 0,
  },

  Mon_Message: {
    fontSize: 16,
    color: '#303030',
  },
});

export default styles;
