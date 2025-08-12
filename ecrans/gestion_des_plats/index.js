import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Etat_D_Un_Plat from '../../composantes/etat_d_un_plat';
import Mon_Input from '../../composantes/input';
import { Activeur_De_La_Recherche_Du_Tableau_De_Plats } from './controlleur';

const Menu = ({ navigation }) => {
  const titre_de_mon_header = "Menu";

  const {
    Le_Message_Du_Serveur,
    set_Le_Message_Du_Serveur,
    Mon_Tableau_De_Plat,
    set_Mon_Tableau_De_Plat,
    updateDisponibiliteById,
    updateAffichageById
  } = Activeur_De_La_Recherche_Du_Tableau_De_Plats({ navigation })

  const input_recherche_de_plat = {
    marginTop: "",
    maxWidth: "98%",
    marginLeft: "1%",
    borderColor: "green",
    placeholder: "Rechercher",
    couleur_du_texte: "gray",
    couleur_du_label: "",
    label: "",
  }

  const [nom_du_plat, setNomDuPlat] = useState('')

  const filterSuggestions = (texte) => {
    setNomDuPlat(texte)
  }

  return (
    <View style={styles.Ma_Page}>
      <Mon_Header titre_de_mon_header={titre_de_mon_header} navigation={navigation} />
      <Mon_Input 
        mon_input={input_recherche_de_plat} 
        value={nom_du_plat} 
        onChangeText={filterSuggestions}
      />

      <ScrollView contentContainerStyle={styles.Ma_Scrolliview}>
        <Etat_D_Un_Plat 
          Mon_Tableau_de_plat={Mon_Tableau_De_Plat.filter(plat =>
            plat.nom.toLowerCase().includes(nom_du_plat.toLowerCase())
          )}
          updateDisponibiliteById={updateDisponibiliteById}
          updateAffichageById={updateAffichageById}
        />
      </ScrollView>
    </View>
  )
}

export default Menu