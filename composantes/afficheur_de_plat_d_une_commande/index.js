import { View, Text , ScrollView , Image} from 'react-native'
import React from 'react'
import styles from './style'

const Afficheur_De_Plat_D_Une_Commande = ({navigation,Liste_De_Plat}) => {

  return (

        <ScrollView>

          {Liste_De_Plat.map((Mon_Plat,Index_De_Mon_Plat)=>(

            <View key = {Index_De_Mon_Plat} style = {styles.Container_Du_Plat}>
    
                <View style = {styles.Container_Photo_Du_Plat}>
                   <Image style = {styles.Photo_Du_Plat} source = {{ uri: Mon_Plat.mon_lien }}/>
                </View>
 
                <View style = {styles.Container_Info_Du_Plat}>

                    <View style = {styles.Container_Caracteristiques_Du_Plat}>
                        <Text style = {styles.Titre_Du_Plat}>🍽️ {Mon_Plat.nom}</Text>
                        
                        <View style = {styles.Container_Du_Prix_Unitaire}>
                            <Text style = {styles.Couleur_Des_Titres_Des_Caracteristiques}>🏷️ Prix Unitaire :</Text> 
                            <Text style = {styles.Couleur_Du_Contenu_Des_Caracteristiques}> {Mon_Plat.prix_unitaire} MATT </Text>
                        </View>

                        <View style = {styles.Container_De_La_Quantite}>
                            <Text style = {styles.Couleur_Des_Titres_Des_Caracteristiques}>🔢 Quantité :</Text>
                            <Text style = {styles.Couleur_Du_Contenu_Des_Caracteristiques}> {Mon_Plat.quantite} </Text>
                        </View>

                        <View style = {styles.Container_Du_Total}>
                            <Text style = {styles.Couleur_Des_Titres_Des_Caracteristiques}>💰 Total :</Text> 
                            <Text style = {styles.Couleur_Du_Contenu_Des_Caracteristiques}> {Mon_Plat.prix_total} MATT</Text>
                        </View>
                        
                        
                        <Text style = {styles.Titre_Personnalisation}>🧑‍🍳 Personnalisation</Text>
                        
                    </View>

                    <View style = {styles.Container_Personnalisation_Du_Plat}>

                        <Text style ={styles.Contenu_Personnalisation}> {Mon_Plat.personnalisation} </Text> 

                    </View>


                </View>
    
            </View>
           ))}
        </ScrollView>
       

  )
}

export default Afficheur_De_Plat_D_Une_Commande