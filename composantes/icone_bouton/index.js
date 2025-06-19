import { View, Text , TouchableOpacity} from 'react-native'
import React from 'react'
import styles from './style'


const Bouton_Icone = ({icone}) => {
  return (

      <View style = {styles.Container_Des_Filtres}>

        
            <View style = {styles.Container_Filtre}>

              <TouchableOpacity>

                <Text style = {styles.Icone_Filtre}>{icone.calendrier}</Text>

              </TouchableOpacity>

            </View>

       
         
       
            <View style = {styles.Container_Filtre}>

              <TouchableOpacity>

               <Text style = {styles.Icone_Filtre}>{icone.personne}</Text>

              </TouchableOpacity>

            </View>

        
        
          

      </View>

  )
}

export default  Bouton_Icone