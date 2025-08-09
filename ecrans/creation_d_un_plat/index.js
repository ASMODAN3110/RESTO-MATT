import { View, Text , ScrollView } from 'react-native'
import React, {useState,useCallback} from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Mon_Input from '../../composantes/input';
import Ajout_Bouton_Photo from '../../composantes/bouton_d_ajout_photo';
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image';

const Creation_D_Un_Plat = ({navigation}) => {

  const titre_de_mon_header = "Créer Ton Plat" ;

  const [imageUri, setImageUri] = useState(null);

  const input_nom_du_plat = {  
    marginTop: '10%',
    maxWidth: '95%',
    marginLeft: '0%',
    borderColor: 'green',
    placeholder: 'Poisson Fris',
    couleur_du_texte: 'gray',
    couleur_du_label: 'green',
    label: 'Nom',  

  };

  const input_prix_du_plat = { 
    marginTop: '10%',
    maxWidth: '95%',
    marginLeft: '0%',
    borderColor: 'green',
    placeholder: '1500 fcfa',
    couleur_du_texte: 'gray',
    couleur_du_label: 'green',
    label: 'Prix', 

  };

  const input_description = { 
    marginTop: '10%',
    maxWidth: '95%',
    marginLeft: '0%',
    borderColor: 'green',
    placeholder: 'ce plat est inspiré des plats sud américain',
    couleur_du_texte: 'gray',
    couleur_du_label: 'green',
    label: 'Description', 

  };

  const creer_mon_plat = {
    largeur: '80%',
    couleur: 'green',
    couleur_du_texte: 'white',
    texte: 'Enregistrer',
  };

  const mon_plat = useCallback(()=>{


  })

  return (

    <View style = {styles.Ma_Page}>

      <Mon_Header titre_de_mon_header = {titre_de_mon_header}  navigation={navigation}/>

      <ScrollView style={styles.Ma_Scrollview}>

        <View style = {styles.Container_Input}>

          <Mon_Input mon_input={input_nom_du_plat} />
          <Mon_Input mon_input={input_prix_du_plat} />
          <Mon_Input mon_input={input_description} />

        </View>

        <View style={styles.Container_Insereur_D_Image}>

          <Ajout_Bouton_Photo onImageSelected={uri => setImageUri(uri)} />  
          
        </View>

        <View style = {styles.Container_Bouton}>

          <Mon_Bouton_Sans_Image mon_bouton={creer_mon_plat} onPress={mon_plat} />
      
        </View>

    
      </ScrollView>



    </View>

  ) 
}

export default Creation_D_Un_Plat