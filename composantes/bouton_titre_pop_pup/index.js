import { View, Text , Image, TouchableOpacity  } from 'react-native'
import React , {useEffect , useState} from 'react'
import Mon_PoPup from '../../composantes/popup';
import styles from './style';


const Bouton_Pour_PoPup = ({Une_Commande_Specifique,Tableau_image_des_caracteristiques,Tableau_titre_des_caracteristiques,Texte_De_Fermeture}) => {

  const  Tableau_de_contenu_de_mes_popups  = Une_Commande_Specifique?.contenu_de_mes_popups || [] ; 

  const [popupVisibleIndex, setPopupVisibleIndex] = useState(null) ; 

  const handleOpenPopup = (index) =>{
    setPopupVisibleIndex(index) ;
  }

  const handleClosePopup = () => {

    setPopupVisibleIndex(null) ; 

  }
  

  return (
  
    
    <View style = {styles.Container_Cadre}>
      {Tableau_de_contenu_de_mes_popups.map((contenu_de_chaque_popup, index) =>( 
        <View style ={styles.Cadre} key={index}>

            < TouchableOpacity onPress={ () =>handleOpenPopup(index)} >  

                <View style = {styles.Container_Photo}>

                    <Image source = {Tableau_image_des_caracteristiques[index]} style = {styles.Photo} />

                </View>


            </TouchableOpacity>

            
            <Mon_PoPup visible = {popupVisibleIndex === index} setVisible = {handleClosePopup} titre = {Tableau_titre_des_caracteristiques[index]} contenu = {contenu_de_chaque_popup} texte_de_fermeture = {Texte_De_Fermeture}  />

        </View> 
      ))}
    </View>

   
   

  )

}

export default Bouton_Pour_PoPup