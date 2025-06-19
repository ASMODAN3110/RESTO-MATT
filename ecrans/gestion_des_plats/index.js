import { View, ScrollView} from 'react-native'
import React , {useState} from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Etat_D_Un_Plat from '../../composantes/etat_d_un_plat';
import Mon_Tableau_de_plat from '../../FakeData/menu';
import Mon_Input from '../../composantes/input';



const Menu = () => {
 
  const titre_de_mon_header = "Menu" ;

  const [texte,setTexte] = useState(0)

  const input_recherche_de_plat = {

    marginTop : "" ,
    maxWidth : "98%" ,
    marginLeft : "1%" , 
    borderColor : "green" ,
    placeholder : "Rechercher" ,
    texte : texte , 
    setTexte : setTexte , 
    couleur_du_texte : "gray" , 
    couleur_du_label : "" ,
    label : "" ,

  }

  return (

      <View style = {styles.Ma_Page}>

          <Mon_Header titre_de_mon_header = {titre_de_mon_header}/>
          <Mon_Input mon_input={input_recherche_de_plat}/>

          <ScrollView contentContainerStyle={styles.Ma_Scrolliview}>
             <Etat_D_Un_Plat Mon_Tableau_de_plat = {Mon_Tableau_de_plat} />
          </ScrollView>

      </View>

  )

}

export default Menu