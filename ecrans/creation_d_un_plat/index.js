import { View, Text , ScrollView } from 'react-native'
import React, {useState,useCallback} from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Mon_Input from '../../composantes/input';
import Ajout_Bouton_Photo from '../../composantes/bouton_d_ajout_photo';
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image';
import { Controlleur_Creation_Plat } from './controlleur';

const Creation_D_Un_Plat = ({navigation}) => {

  const titre_de_mon_header = "Créer Ton Plat" ;

  const {
  
    nom_de_mon_plat,
    setNomDeMonPlat,
    prix_de_mon_plat,
    setPrixDeMonPlat,
    description_de_mon_plat,
    setDescriptionDeMonPlat,
    imageBase64,
    setImageBase64,  // On expose le setter pour l'image aussi
    message_du_serveur,
    CreerMonPlat,
    texte_de_l_image ,
    input_nom_du_plat ,
    input_prix_du_plat ,
    input_description ,
  
  } = Controlleur_Creation_Plat({navigation})


  const creer_mon_plat = {
    largeur: '80%',
    couleur: 'green',
    couleur_du_texte: 'white',
    texte: 'Enregistrer',
  };


  return (

    <View style = {styles.Ma_Page}>

      <Mon_Header titre_de_mon_header = {titre_de_mon_header}  navigation={navigation}/>

      <ScrollView style={styles.Ma_Scrollview}>

        <View style = {styles.Container_Input}>

          <Mon_Input mon_input={input_nom_du_plat} value={nom_de_mon_plat} onChangeText={setNomDeMonPlat} />
          <Mon_Input mon_input={input_prix_du_plat} value={prix_de_mon_plat} onChangeText={setPrixDeMonPlat} />
          <Mon_Input mon_input={input_description} value={description_de_mon_plat} onChangeText={setDescriptionDeMonPlat}/>

        </View>

        <View style={styles.Container_Insereur_D_Image}>

           {/* On envoie le base64 directement au contrôleur */}
          <Ajout_Bouton_Photo onImageSelected={setImageBase64} />
          <Text style = { [ {color : texte_de_l_image.couleur}]}>{texte_de_l_image.texte}</Text> 
          
        </View>

        <View style = {styles.Container_Bouton}>

          <Mon_Bouton_Sans_Image mon_bouton={creer_mon_plat} onPress={CreerMonPlat} />
      
        </View>

    
      </ScrollView>



    </View>

  ) 
}

export default Creation_D_Un_Plat