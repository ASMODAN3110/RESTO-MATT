import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../theme/color";

const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({

  Ma_Page : {
   flex : 1 ,
   backgroundColor : "white" , 

  } , 

  Ma_ScrollView : {

    marginTop : height * 0.05 ,
  } , 

})

export default styles