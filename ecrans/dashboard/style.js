import { Dimensions, StyleSheet } from "react-native";

 const {width,height} = Dimensions.get('window')

 
 const styles = StyleSheet.create({


  Ma_Page : {

    backgroundColor : 'white' ,
    
  } ,

   

  Ma_Scrolliview : {

    paddingBottom: height * 0.1  ,


  },

   
  Navigation_Rapide : {

     flexDirection : 'row'  ,
     justifyContent : "space-around" , 
     marginTop : height * 0.02 , 
     marginBottom : height * 0.02


  } ,


   


 })

 export default styles