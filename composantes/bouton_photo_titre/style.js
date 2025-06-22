import { Dimensions, StyleSheet } from "react-native";

 const {width,height} = Dimensions.get('window')

 
 const styles = StyleSheet.create({

   Container_Cadre : {

     flexDirection : "row" ,
     flexWrap : "wrap" ,
     justifyContent : "space-around" ,
     
   } , 

   
   Cadre : {
        
      borderRadius : width * 0.01 ,
      flexDirection : 'column' ,
      alignItems : 'center' , 
      

   } , 

   Texte :  {

      fontWeight : 'bold' , 
      color: 'gray' ,  

  

   } ,

   Photo : {

     width : width * 0.2 ,
     height : width * 0.2 , 
     borderRadius :  width * 0.1 / 2


   } , 



 })

 export default styles