import { View, Text , Image , ScrollView } from 'react-native'
import React from 'react'
import Mon_Header from '../../composantes/header';
import styles from './style';
import Cadre_Info_Profil from '../../composantes/cadre_info_profil';
import Mon_Tableau_De_Cadre from '../../FakeData/profil';
import Afficheur_De_Logo from '../../composantes/afficheur_logo';

const Parametres = () => {

  const titre_de_mon_header = "Paramètres" ; 
  const Image_Du_Logo = require("../../assets/jpg/restaurant_logo.jpg") ;

 
  return (

    <View style = {styles.Ma_Page}>
      
     
      <Mon_Header titre_de_mon_header = {titre_de_mon_header}/>

      <Afficheur_De_Logo Image_Du_Logo = {Image_Du_Logo} />

      <ScrollView>

        <Cadre_Info_Profil Mon_Tableau_De_Cadre = {Mon_Tableau_De_Cadre} />

      </ScrollView>

      

    </View>

  )

}

export default Parametres