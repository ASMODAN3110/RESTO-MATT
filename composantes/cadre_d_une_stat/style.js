import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../theme/color";

const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({

  Container_De_Cadre_De_Stat : {

    flexDirection : "row" ,
    flexWrap : "wrap" ,
    justifyContent : "space-around" ,
   

  } ,

  Cadre_D_Une_Stat : {
    
    flexDirection : "column",
    alignItems : "center" , 
    justifyContent : "space-around" ,
    backgroundColor : Colors.basilSoft ,
    width : width * 0.45 ,
    height : height * 0.2 ,
    borderWidth : width * 0.0025 ,
    borderColor : Colors.basilLight ,
    marginTop : height * 0.02 ,

  } ,

  Titre_D_Un_Cadre : {
     
    color : Colors.basilDark ,
    fontWeight : "bold" ,

  } ,

  Nombre_D_Un_Cadre : {

    color : "green" ,
    fontWeight : "bold" ,
  } , 

  Description_D_Un_Cadre : {

    color : Colors.basil ,
  }



})

export default styles