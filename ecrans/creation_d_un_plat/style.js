import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../theme/color";

const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({


  Ma_Page : {

    flex : 1 , 
    backgroundColor : "white", 
  
  } , 

  Ma_Scrollview : {

    flex : 1 ,

  } , 

  Container_Input: {
    flex: 1,                // occupe tout l'espace du parent
    flexDirection: "column", 
    width: "100%",
    paddingLeft : "2.5%" ,
  } ,

  Container_Insereur_D_Image : {

     flexDirection : "column" ,
   
     alignItems : "center" ,
     flex : 2 ,

  } ,

  Container_Bouton : {
     flex : 3 ,
     flexDirection : "row" ,
     justifyContent : "center" ,
     marginTop : height * 0.05 ,
  }

 
})

export default styles