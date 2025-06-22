import { View, Text , TouchableOpacity} from 'react-native'
import React from 'react'
import styles from './style'


const Bouton_Icone = ({Mon_Tableau_D_Icone}) => {

  return (

      <View style = {styles.Container_Des_Filtres}> 

        {Mon_Tableau_D_Icone.map((Mon_Icone,index_Mon_Icone)=>(

            <View key = {index_Mon_Icone} style = {styles.Container_Filtre}>

              <TouchableOpacity>

                <Text style = {styles.Icone_Filtre}>{Mon_Icone}</Text>

              </TouchableOpacity>

            </View>

        ))}

      </View>

  )
  
}

export default  Bouton_Icone