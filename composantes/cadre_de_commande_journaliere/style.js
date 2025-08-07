import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../theme/color";

const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({

 
 
  Ma_ScrollView : {

    paddingBottom: height * 0.2 ,
    
  } ,


  Ma_Carte : {

    backgroundColor : Colors.basilSoft  ,
    marginTop : height * 0.05 ,
    borderRadius : width * 0.05 ,
    maxWidth : "95%" ,
    marginLeft : width * 0.025 ,
    flexDirection : "row" , 
  
  } , 

  Container_Photo_Du_Plat : {

    flex : 1 ,

  } , 

  Photo_Du_Plat : {

     width : width * 0.25 , 
     height :  width * 0.25 ,
     borderRadius : width * 0.25 / 2 , 
     marginTop : height * 0.0125 ,
     marginBottom : height * 0.0125 ,
    
  } ,

  Container_D_Information_Du_Plat : {

     flexDirection : "column" , 
     flex : 2 ,

  } , 

  Container_Du_Titre : {
    
     marginTop : height * 0.0125 * 2,
    
  } ,

  Titre_Du_Plat : {

    color : Colors.black , // je mets la couleur grise
    fontWeight : "bold" , // je mets en gras pour attirer l entention
  
  } , 

  Info_Des_Plats : {
   
    flexDirection : "row" , // je mets ça sous forme de ligne
    // backgroundColor  : "white" ,
    justifyContent : "space-between" ,
  } , 

  Info_Du_Client : {

    flexDirection : "row" , // je mets ça sous forme de ligne
    //backgroundColor : "white" , // ceci me permet  de donner d abord une couleur blanche
    justifyContent : "space-between" , // pour qu il y ait un meme espace entre les elements


  } , 

  Container_Etat_De_La_Commande : {


  } , 

  Etat_De_La_Commande : {

    color : Colors.basilDark

  } ,

  Point_Matt : {

    color : Colors.basilDark
     
  } ,

  Nbre_De_Plat : { 

    color : Colors.basilDark

  } ,

  Nom_Du_Client : {

    color : Colors.basilDark

  } ,

 
})



export default styles