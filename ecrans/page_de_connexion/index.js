import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import styles from './style';
import Mon_Input from '../../composantes/input';
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image';
import { useConnexionController } from './controlleur';

const Page_De_Connexion = ({navigation}) => {

  const {
    nom_de_mon_restaurant,
    setNomDeMonRestaurant,
    motDePasse,
    setMotDePasse,
    messageServeur,
    seConnecter,
  } = useConnexionController(navigation = {navigation});

  const input_nom_du_restaurant = {
    marginTop: '1%',
    maxWidth: '90%',
    marginLeft: '',
    borderColor: 'green',
    placeholder: 'Restaurant',
    couleur_du_texte: 'gray',
    couleur_du_label: '',
    label: '',
  };

  const input_mot_de_passe = {
    marginTop: '1%',
    maxWidth: '90%',
    marginLeft: '',
    borderColor: 'green',
    placeholder: '#############',
    couleur_du_texte: 'gray',
    couleur_du_label: '',
    label: '',
  };

  const bouton_se_connecter = {
    largeur: '80%',
    couleur: 'green',
    couleur_du_texte: 'white',
    texte: 'Se Connecter',
  };

  return (
    <View style={styles.Ma_Page}>
      <ScrollView style={styles.Container_Composant_De_Ma_Page}>
        <View style={styles.Container_Logo}>
          <Image style={styles.Logo} source={require('../../assets/jpg/MattLogo.jpg')} />
        </View>

        {messageServeur !== '' && (
          <View style={{ marginTop: 20 }}>
            <Text style={{ color: 'red', fontWeight: 'bold', textAlign: 'center' }}>
              {messageServeur}
            </Text>
          </View>
        )}

        <View style={styles.Container_Des_Labels}>
          <Mon_Input mon_input={input_nom_du_restaurant} value={nom_de_mon_restaurant} onChangeText={setNomDeMonRestaurant} />
          <Mon_Input mon_input={input_mot_de_passe} value={motDePasse} onChangeText={setMotDePasse} />

          <View style={styles.Container_Forget_Password}>
            <TouchableOpacity>
              <Text style={styles.Forget_Password}>Mot de passe oublié ?</Text>
            </TouchableOpacity>
          </View>

          <Mon_Bouton_Sans_Image mon_bouton={bouton_se_connecter} onPress={seConnecter} />

          <View style={styles.Container_Forget_Password}>
            <TouchableOpacity>
              <Text style={styles.Forget_Password}>Déjà inscrit ?</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

export default Page_De_Connexion;
