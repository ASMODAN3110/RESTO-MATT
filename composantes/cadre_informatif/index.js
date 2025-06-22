import { View, Text , Image } from 'react-native'
import React from 'react'
import styles from './style'

const Cadre_Informatif = ({Mon_Tableau_De_Cadre}) => {
  return (
    
    <View  style ={styles.Container_Cadre}>

      {Mon_Tableau_De_Cadre.map((Mon_Cadre,index_Mon_Cadre)=>(

        <View key = {index_Mon_Cadre} style ={styles.Cadre}>

            <View style ={styles.Container_Titre} >
 
              <Text style = {styles.Titre}>{Mon_Cadre.titre}</Text>

            </View>

            <View style = {styles.Container_Photo}>

              <Image source = {Mon_Cadre.image} style = { styles.Photo }/>

            </View>

            <View style={styles.Container_Nom_Info}>

               <Text style={styles.Nom_Info}>{Mon_Cadre.statut}</Text>

            </View>

            <View style={styles.Container_Chiffre_Info}>

                <Text style={styles.Chiffre_Info}>{Mon_Cadre.quantite}</Text>

            </View>
            
        </View>

      ))}

    </View>

  )

}

export default Cadre_Informatif