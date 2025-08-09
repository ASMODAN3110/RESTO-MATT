import { View , Image  , Text , ScrollView} from 'react-native'
import React, { useState } from 'react'
import styles from './style';
import Mon_Header from '../../composantes/header';
import Mon_Input from '../../composantes/input';
import Cadre_De_Commande_Journaliere from '../../composantes/cadre_de_commande_journaliere';
import { Activeur_De_La_Recherche_Du_Tableau_De_Commande_Journaliere } from './controlleur';




const Commandes_Du_Jour = ({navigation}) => { 
    
  const titre_de_mon_header = "Commandes Journalière" ;

  const {
    Le_Message_Du_Serveur ,
    set_Le_Message_Du_Serveur ,
    Mon_Tableau_De_Commande_Journaliere , 
    set_Mon_Tableau_De_Commande_Journaliere ,
   
  } = Activeur_De_La_Recherche_Du_Tableau_De_Commande_Journaliere({navigation})

  const input_recherche_de_la_commande = { 
    marginTop: '1%',
    maxWidth: '95 %',
    marginLeft: '2.5%',
    borderColor: 'green',
    placeholder: 'Commande 2',
    couleur_du_texte: 'gray',
    couleur_du_label: '', 
    label: '', 

  };

  const Mon_Lien = "AfficheUneCommande" // ceci représente mon écran ou j affiche les détails de chaque commande

  const [nom_de_la_commande,setNomDeLaCommande] = useState('') // pour un départ je ne met aucun nom de commande

  const filterSuggestions = (texte) => {
   
    setNomDeLaCommande(texte) // 
   
  }



  return (

    <View style={styles.Ma_Page}>

      <Mon_Header titre_de_mon_header = {titre_de_mon_header}  navigation={navigation}/>

      <Mon_Input mon_input={input_recherche_de_la_commande} value ={nom_de_la_commande} onChangeText={filterSuggestions}  />

      <Cadre_De_Commande_Journaliere navigation={navigation} Mon_Lien={Mon_Lien} Mon_Tableau_De_Commande_Journaliere={
            Mon_Tableau_De_Commande_Journaliere.filter(commande =>
              commande.titre.toLowerCase().includes(nom_de_la_commande.toLowerCase())
            )
        }
      />

    </View>
    
  )
  

};


export default  Commandes_Du_Jour