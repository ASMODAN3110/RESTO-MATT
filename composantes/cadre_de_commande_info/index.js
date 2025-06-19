import { View, Text , Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'
 
const Cadre_Commande_Info = ({Une_Commande_Specifique ,navigation}) => {

  return (

    <TouchableOpacity onPress = { ()=>navigation.navigate(Une_Commande_Specifique["lien_de_ma_page"], {Une_Commande_Specifique}) } >

        <View style = {styles.Cadre}>
                
            <View style = {styles.Container_Photo}>
                
                <Image source = {Une_Commande_Specifique['image']} style = {styles.Photo}/>
                
            </View>

            <View style = {styles.Container_Info}>

                <View style = {styles.Container_Info_Commande}>


                <Text style = {styles.Titre_De_La_Commande}>{Une_Commande_Specifique['nom_de_la_commande']}</Text>
                <Text style = {styles.Nom_Du_Client}>{Une_Commande_Specifique['nom_du_client']}</Text>
                <Text style = {styles.Etat_Commande}>{Une_Commande_Specifique['statut']}</Text>
                <Text style = {styles.Note_De_La_Commande}>{Une_Commande_Specifique['note']}</Text>
 
                 
                


                </View>


              
                


            </View>


            
        
        
        </View>

    </TouchableOpacity>

   
          
          
  )
}

export default Cadre_Commande_Info