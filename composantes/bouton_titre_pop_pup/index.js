import { View, Text , Image, TouchableOpacity  } from 'react-native'
import React , {useEffect , useState} from 'react'
import Mon_PoPup from '../../composantes/popup';
import styles from './style';

const Bouton_Pour_PoPup = ({Une_Commande_Specifique,Texte_De_Fermeture}) => {

  const details  = Une_Commande_Specifique?.details || [] ; 

  const [popupVisibleIndex, setPopupVisibleIndex] = useState(null) ; 

  const handleOpenPopup = (index) =>{
    setPopupVisibleIndex(index) ;
  }

  const handleClosePopup = () => {

    setPopupVisibleIndex(null) ; 

  }
  

  return (
  
    
    <View style = {styles.Container_Cadre}>
      {details.map((item, index) =>( 
        <View style ={styles.Cadre} key={index}>

            < TouchableOpacity onPress={ () =>handleOpenPopup(index)} >  

                <View style = {styles.Container_Photo}>

                    <Image source = {item.image} style = {styles.Photo} />

                </View>


            </TouchableOpacity>

            
            <Mon_PoPup visible = {popupVisibleIndex === index} setVisible = {handleClosePopup} titre = {item.nom} contenu = {item.contenu_du_pop} texte_de_fermeture = {Texte_De_Fermeture}  />

        </View> 
      ))}
    </View>

   
   

  )

}

export default Bouton_Pour_PoPup