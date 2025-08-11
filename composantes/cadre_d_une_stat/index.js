import { View, Text } from 'react-native'
import React from 'react'
import styles from './style'

const Cadre_D_Une_Stat = ({Mon_Tableau_De_Stats}) => {

  return (

    <View style = {styles.Container_De_Cadre_De_Stat}>
      {Mon_Tableau_De_Stats.map((mon_cadre_de_stats,index_cadre_de_stats)=>(
        <View key = {index_cadre_de_stats} style = {styles.Cadre_D_Une_Stat}>

            <Text style = {styles.Titre_D_Un_Cadre}>{mon_cadre_de_stats["titre"]}</Text>
            <Text style = {styles.Nombre_D_Un_Cadre}>{mon_cadre_de_stats["nombre"]}</Text>
            <Text style = {styles.Description_D_Un_Cadre}>{mon_cadre_de_stats["description"]}</Text>

        </View>
       ))}
    </View>

  )

}

export default Cadre_D_Une_Stat