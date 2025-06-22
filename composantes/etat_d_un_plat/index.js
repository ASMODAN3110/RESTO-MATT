import { View, Text , Image } from 'react-native'
import React from 'react'
import styles from './style'
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image' ;
import Lien_Texte from '../../composantes/lien_texte' ;
import Mon_Switch from '../../composantes/switch' ;

const Etat_D_Un_Plat = ({Mon_Tableau_de_plat}) => {

  return (

    <View>
      {Mon_Tableau_de_plat.map((Mon_plat,index_plat)=>(
        <View key = {index_plat} style = {styles.Control_Du_Plat}>

            <View style = {styles.Container_Image_Plat}>
                <Image style = {styles.Image_Plat} source={Mon_plat.image}/>
            </View>

            <View style = {styles.Container_Du_Nom}>
                <Text style = {styles.Nom}>{Mon_plat.nom}</Text>
            </View>

            <View style = {styles.Container_Du_Switch}>
                <Mon_Switch/>
            </View>

            <View style = {styles.Changeur_D_Etat} >
                <Mon_Bouton_Sans_Image mon_bouton = {Mon_plat.bouton_d_affichage} />
            </View>


            <View style = {styles.Aligneur_Horizontal}>

                <View style = {styles.Aligneur_Vertical}>

                    <Lien_Texte mon_lien={Mon_plat.lien_heure_d_ouverture}/>
                    <Text style = {styles.Couleur_De_Tiret}>-</Text>
                    <Lien_Texte mon_lien={Mon_plat.lien_heure_de_fermeture}/>

                </View>

                <View style = {styles.Aligneur_Vertical}>

                    <Lien_Texte mon_lien={Mon_plat.lien_jour_d_ouverture}/>
                    <Text style = {styles.Couleur_De_Tiret}>-</Text>
                    <Lien_Texte mon_lien={Mon_plat.lien_jour_de_fermeture}/>

                </View>
                
            </View>
   
        </View>
       ))}
    </View>

  )

}

export default Etat_D_Un_Plat