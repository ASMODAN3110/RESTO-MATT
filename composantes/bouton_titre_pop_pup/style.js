import {Dimensions , StyleSheet } from "react-native";

const {width,height} = Dimensions.get('window') ;

const styles = StyleSheet.create({


     Container_Cadre : {

      flexDirection : 'row' ,
      flexWrap : 'wrap' , 
    
    } ,


    Cadre : {

        flexDirection : 'column' , 
        marginTop : height * 0.05 , 
        marginLeft : width * 0.25/4 , 
        width : width * 0.25 ,
       

    } , 


    Container_Photo : {

        flexDirection : 'row' , 
       
       
    } ,

    Photo : { 

         width : width * 0.25,
         height :  width * 0.25 , 
         borderRadius :  width * 0.25 / 2 ,
       
    } , 

   

  





})

export default styles