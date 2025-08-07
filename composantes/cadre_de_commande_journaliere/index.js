import { View, Text, TouchableOpacity , ScrollView , Image } from 'react-native'
import React from 'react'
import styles from './style';

const Cadre_De_Commande_Journaliere = ({navigation,Mon_Lien,Mon_Tableau_De_Commande_Journaliere}) => {

  return (

    <ScrollView contentContainerStyle={styles.Ma_ScrollView}>
     {Mon_Tableau_De_Commande_Journaliere.map((Ma_Commande_Journaliere,Index_Ma_Commande_Journaliere)=>(

        <TouchableOpacity key = {Index_Ma_Commande_Journaliere} onPress={()=> { navigation.navigate(Mon_Lien,{Ma_Commande_Journaliere}) ; }}>

            <View style = {styles.Ma_Carte}>
                    
                <View style = {styles.Container_Photo_Du_Plat}>
                    {/*ceci est un l espace de ma photo*/}
                    <Image style = {styles.Photo_Du_Plat} source = {{ uri: Ma_Commande_Journaliere.photo}}/>
                    
                </View>

                <View style = {styles.Container_D_Information_Du_Plat}>
                    {/*dans cette vue je mets les autres informations écrites*/}

                    <View style = {styles.Container_Du_Titre}>
                        {/** Titre De La Commande */}
                        <Text style = {styles.Titre_Du_Plat}>{Ma_Commande_Journaliere.titre}</Text>
                    </View>

                    <View style = {styles.Info_Des_Plats}>

                        <View>
                            {/*le Prix De La Commande*/}
                            <Text style = {styles.Point_Matt}>💵 {Ma_Commande_Journaliere.prix_total} MATT</Text>
                        </View>

                        <View>
                            {/*le nombre de plat a l intérieur*/}
                            <Text style = {styles.Nbre_De_Plat}>🍽️ {Ma_Commande_Journaliere.nbre_total_de_plat} Plats</Text>

                        </View>

                    </View>

                    <View style={styles.Info_Du_Client}>

                        <View>
                            {/* le nom de la personne ayant commandé */}
                            <Text style = {styles.Nom_Du_Client}>👤 {Ma_Commande_Journaliere.nom_du_client}</Text>
                        </View>

                    </View>
                    

                    

                    <View style = {styles.Container_Etat_De_La_Commande}>
                        {/* Etat De La Commande*/}
                        <Text style = {styles.Etat_De_La_Commande}>{Ma_Commande_Journaliere.etat_de_la_commande}</Text>

                    </View>


                </View>
            
            </View> 

        </TouchableOpacity>      
       ))}
    </ScrollView>
    

   

  )
}

export default Cadre_De_Commande_Journaliere