import { View, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import Mon_Header from '../../composantes/header';
import styles from './style';
import Cadre_Info_Profil from '../../composantes/cadre_info_profil';
import Afficheur_De_Logo from '../../composantes/afficheur_logo';
import { Activeur_De_La_Recherche_D_Info_Du_Restaurant } from './controlleur';

const Parametres = ({navigation}) => {

  const titre_de_mon_header = "Paramètres"; 
  const Image_Du_Logo = require("../../assets/jpg/restaurant_logo.jpg");

  const {

        Le_Message_Du_Serveur ,
        set_Le_Message_Du_Serveur , 
        Tableau_D_Info_Restaurant ,
     
  } = Activeur_De_La_Recherche_D_Info_Du_Restaurant({navigation})

 
 const Mon_Tableau_De_Cadre = [

      {
        Titre: "Nom",
        Info: Tableau_D_Info_Restaurant["nom"],
      },

      {
        Titre: "Localisation",
        Info: Tableau_D_Info_Restaurant["localisation"],
      },

      {
        Titre: "Numéro",
        Info: Tableau_D_Info_Restaurant["numero"] ,
      },

      {
        Titre: "Email",
        Info: Tableau_D_Info_Restaurant["email"] ,
      },

      {
        Titre: "Jour d'inscription",
        Info: Tableau_D_Info_Restaurant["jour_d_inscription"] ,
      },

      {
        Titre: "Type de cuisine",
        Info: Tableau_D_Info_Restaurant["type_de_cuisine"] ,
      },

      {
        Titre: "Description",
        Info: Tableau_D_Info_Restaurant["description"] ,
      },

     
  ];

  return (

    <View style={styles.Ma_Page}>

      <Mon_Header titre_de_mon_header={titre_de_mon_header} navigation={navigation}/>

      <Afficheur_De_Logo Image_Du_Logo={Image_Du_Logo} />

      <ScrollView>
        <Cadre_Info_Profil Mon_Tableau_De_Cadre={Mon_Tableau_De_Cadre} />
      </ScrollView>

    </View>

  );

}

export default Parametres;
