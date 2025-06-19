import { View, Text , Image } from 'react-native'
import React from 'react'
import styles from './style'

const Cadre_Informatif = ({FirstCard,SecondCard}) => {
  return (
    
    <View  style ={styles.Container_Cadre}>

        <View style ={styles.Cadre}>

            <View style ={styles.Container_Titre} >

              <Text style = {styles.Titre}>{FirstCard["titre"]}</Text>

            </View>

            

            <View style = {styles.Container_Photo}>

              <Image source = {FirstCard["image"]} style = { styles.Photo }/>

            </View>

            <View style={styles.Container_Nom_Info}>

               <Text style={styles.Nom_Info}>{FirstCard["statut"]}</Text>

            </View>

            <View style={styles.Container_Chiffre_Info}>

                <Text style={styles.Chiffre_Info}>{FirstCard["quantite"]}</Text>

            </View>
            
            
           
        </View>





        <View style ={styles.Cadre}>

            <View style ={styles.Container_Titre} >

              <Text style = {styles.Titre}>{SecondCard["titre"]}</Text>

            </View>

            

            <View style = {styles.Container_Photo}>

              <Image source = {SecondCard["image"]} style = { styles.Photo }/>

            </View>

            <View style={styles.Container_Nom_Info}>

                <Text style={styles.Nom_Info}>{SecondCard["statut"]}</Text>

            </View>

            <View style={styles.Container_Chiffre_Info}>

                <Text style={styles.Chiffre_Info}>{SecondCard["quantite"]}</Text>

            </View>
            
            
           
        </View>


    </View>


       
    


  )
}

export default Cadre_Informatif