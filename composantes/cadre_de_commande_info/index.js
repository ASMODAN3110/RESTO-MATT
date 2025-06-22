import { View, Text , Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'
 
const Cadre_Commande_Info = ({tableau_de_plat ,navigation}) => {

  return (

      <View style = {styles.Container_Du_Cadre}>
       {tableau_de_plat.mes_commandes.map((Ma_Commande,index_Ma_Commande)=>(
        <TouchableOpacity key = {index_Ma_Commande} onPress = { ()=>navigation.navigate(tableau_de_plat.lien_de_ma_page ,  {
          ma_commande: Ma_Commande,
          image_des_caracteristiques: tableau_de_plat.image_des_caracteristiques ,
          titre_des_caracteristiques : tableau_de_plat.titre_des_caracteristiques ,
        }) } >
        
            <View style = {styles.Cadre}>
                    
                <View style = {styles.Container_Photo}>
                    
                    <Image source = {Ma_Commande.image} style = {styles.Photo}/> 
                    
                </View>

                <View style = {styles.Container_Info}>

                    <View style = {styles.Container_Info_Commande}>

                      <Text style = {styles.Titre_De_La_Commande}>{Ma_Commande.nom_de_la_commande}</Text>
                      <Text style = {styles.Nom_Du_Client}>{Ma_Commande.nom_du_client}</Text>
                      <Text style = {styles.Etat_Commande}>{Ma_Commande.statut}</Text>
                      <Text style = {styles.Note_De_La_Commande}>{Ma_Commande.note}</Text>
      
                    </View>

                </View>

            </View>
         
        </TouchableOpacity>
       ))}
      </View>

   
          
          
  )
}

export default Cadre_Commande_Info