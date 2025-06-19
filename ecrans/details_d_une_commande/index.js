import { View , Text , ScrollView } from 'react-native'
import React , {useEffect , useState} from 'react'
import styles from './style';
import Bouton_Pour_PoPup from '../../composantes/bouton_titre_pop_pup';
import Titre_D_Un_Header from '../../composantes/titre_d_un_header';



const Details_D_une_Commande = ({navigation,route}) => {
 
  const Une_Commande_Specifique = route.params.Une_Commande_Specifique

  const [visible,setVisible] = useState(false)
  const Texte_De_Fermeture = "Ok" 
  const mon_code_de_couleur = '#397655' 



  return (

    <View style = {styles.Ma_Page} >

      <Titre_D_Un_Header navigation = {navigation} mon_titre = {Une_Commande_Specifique['nom_de_la_commande']} mon_code_de_couleur = {mon_code_de_couleur} />


      <ScrollView contentContainerStyle={styles.Ma_Scrolliview}>
         <Bouton_Pour_PoPup Une_Commande_Specifique = {Une_Commande_Specifique} Texte_De_Fermeture = {Texte_De_Fermeture} />
      </ScrollView>

      

    </View>


  )
}

export default Details_D_une_Commande