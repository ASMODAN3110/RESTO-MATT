import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import React , {useState} from 'react';
import styles from './style';
import Mon_Input from '../../composantes/input';
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image';
import { useConnexionController } from './controlleur';
import { Recupere_Les_Noms_Des_Restaurants } from './controlleur_noms_de_restaurants';


const Page_De_Connexion = ({navigation}) => {

  const {
    nom_de_mon_restaurant,
    setNomDeMonRestaurant,
    motDePasse,
    setMotDePasse,
    messageServeur,
    seConnecter,
  } = useConnexionController({navigation});

  const  {

    Mon_Texte_Saisi , // ceci représente mon texte qui est entrain d etre saisi
    Set_Mon_Texte_Saisi , // ceci représente la fonction qui permettra a mon texte d etre saisi
    Message_Du_Serveur , // ceci contient le message que mon serveur affichera
    Set_Message_Du_Serveur ,  // ceci représente la fonction qui me permettra de modifier la valeur du texte du serveur
    Tableau_De_Restaurant , // ceci représente mon tableau de restaurant qu il y a dans MATT  , ce tableau sera modifier en interne
    Set_Tableau_De_Restaurant , // ceci me permet de modifier la valeur de ma liste de restaurant
    Envoi_Du_Texte_Saisi , // ceci est une fonction qui me permet d envoyer le texte

  } = Recupere_Les_Noms_Des_Restaurants()

  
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

  const filterSuggestions = (texte) => {
   
    Set_Mon_Texte_Saisi(texte) // modification de mon texte qui est entrain d etre saisi
    setNomDeMonRestaurant(texte) // 
    Envoi_Du_Texte_Saisi() // ici j envoie en temps réel le texte qui est entrain d etre saisit
   

  }

  const choisirSuggestion = (nom) => {
    setNomDeMonRestaurant(nom);
    Set_Tableau_De_Restaurant([]);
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

          <Mon_Input mon_input={input_nom_du_restaurant} value={nom_de_mon_restaurant} onChangeText={filterSuggestions} suggestions={Tableau_De_Restaurant.map(r => r.nom)} onSuggestionPress={choisirSuggestion}/>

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
