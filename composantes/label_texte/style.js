import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../theme/color";

const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({

  Container_De_Mon_Texte : {

    backgroundColor : Colors.basil ,
    width : width  ,
    height : height * 0.1 ,
    flexDirection : "column" ,
    justifyContent : "center"  ,
    alignItems : "center" , 
   
  } ,

  Texte : {

    color : "white" ,
    fontWeight : "bold" , 



  } , 



})

export default styles