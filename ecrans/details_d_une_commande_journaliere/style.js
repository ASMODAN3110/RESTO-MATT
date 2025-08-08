import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../theme/color";


const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({

    Ma_Page : {

    flex : 1 ,
    backgroundColor : "white" , 

    } ,

    Container_Du_Plat : {

        flexDirection : "column" ,

    } ,

    Container_Photo_Du_Plat : {

        marginLeft : width * 0.1/2 ,
        marginTop : height * 0.025 ,
        marginBottom : height * 0.025 ,
    } ,

    Photo_Du_Plat : {

        width : width * 0.9,
        height : height / 3 , 
        borderTopLeftRadius : width * 0.1 ,
        borderTopRightRadius : width * 0.1 ,

    } ,

    Container_Info_Du_Plat : {
      
       flexDirection : "column" ,  
       height : height / 3 , 
       marginLeft :  width * 0.1/2 ,
       backgroundColor : Colors.basilSoft , 
       width : width * 0.9 , 
       borderBottomLeftRadius : width * 0.1 ,
       borderBottomRightRadius : width * 0.1 ,
      

    } , 

    Container_Caracteristiques_Du_Plat : {

        flexDirection : "column" ,
        flex : 2 , // prenez les 2/3 de l espace de votre parent
        justifyContent : "space-between" ,  // pour créer de l espace entre
        marginLeft : width * 0.05 , // voici pour la bordure de mes caractéristiques
    } ,

    Container_Personnalisation_Du_Plat : {
        flexDirection : "column" , 
        flex : 1 , // voici l espace que le titre va occupé en terme de colonne
        marginLeft : width * 0.05 , // voici pour la bordure de mes caractéristiques
        
    } , 

    Container_Du_Prix_Unitaire : {

        flexDirection : "row" ,

    } , 

    Container_De_La_Quantite : {

        flexDirection : "row" ,

    } , 

    Container_Du_Total : {

        flexDirection : "row" ,

    } , 


    Titre_Du_Plat : {

        color : Colors.basilDark , // vert foncé
        fontWeight : "bold" ,  // couleur foncé
    } , 

    Couleur_Des_Titres_Des_Caracteristiques : {

        color : Colors.basil ,
    } ,

    Couleur_Du_Contenu_Des_Caracteristiques : {

        color : Colors.basilDark ,
    } ,


    Titre_Personnalisation : {

        color : Colors.basilDark ,
    } ,
 
    Contenu_Personnalisation : {

        color : Colors.basil ,

    } ,


    Aligneur_De_Bouton : {

      flexDirection : "row" ,
     
      width: "85%",        // obligatoire
      alignSelf: "center", //  centrer le tout
    } ,


   

    





})

export default styles