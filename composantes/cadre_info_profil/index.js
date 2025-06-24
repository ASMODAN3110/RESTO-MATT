import { View, Text , TouchableOpacity } from 'react-native'
import React , {useState} from 'react'
import styles from './style'
import Mon_PoPup from '../popup';

const Cadre_Info_Profil = ({Mon_Tableau_De_Cadre}) => {

  const [popupVisibleIndex, setPopupVisibleIndex] = useState(null) ; 
  
  const handleOpenPopup = (index) =>{
    setPopupVisibleIndex(index) ;
  }
  
  const handleClosePopup = () => {

    setPopupVisibleIndex(null) ; 

  }

  const Texte_De_Fermeture = "ok" ; 

  return (

    <View style = {styles.Ma_Disposition_De_Cadre}>
      {Mon_Tableau_De_Cadre.map((Mon_Cadre,index_Mon_Cadre)=>(
       <TouchableOpacity key = {index_Mon_Cadre} onPress={ () =>handleOpenPopup(index_Mon_Cadre)} > 
        <View  style = {styles.Mon_Container_Cadre}>

            <View style = {styles.Mon_Container_Titre}>

                <Text style = {styles.Mon_Titre}>{Mon_Cadre.Titre}</Text>

            </View>

        </View>
        
         <Mon_PoPup visible = {popupVisibleIndex === index_Mon_Cadre} setVisible = {handleClosePopup} titre = {Mon_Cadre.Titre} contenu = {Mon_Cadre.Info} texte_de_fermeture = {Texte_De_Fermeture}  />

       </TouchableOpacity>
      ))}   

      
    </View>

    

  )

}

export default Cadre_Info_Profil