import { Dimensions, StyleSheet } from "react-native";

const {width,height} = Dimensions.get("window") ; 


const styles = StyleSheet.create({

    Mon_Input : {

      
       borderRadius : width * 0.025 ,
       borderWidth : width * 0.00125 ,
      
     
    } , 

  

})


export default styles 