import { StyleSheet , Dimensions } from "react-native";

const {width,height} = Dimensions.get('window')

const styles = StyleSheet.create({


    
   Container_Cadre : {

    flexDirection : 'row' , 
    flexWrap : "wrap" ,
   
      

   } ,
   
   Cadre : {

     flexDirection : 'column' , 
     backgroundColor: '#95BC9F', // 30% d'opacité
     width : width * 0.4 ,
     borderRadius: height  * 0.02, // (Optionnel) coins arrondis pour l’esthétique
     justifyContent : "space-between" , 
     marginLeft : width * 0.2/3 ,
     marginBottom :  height  * 0.02 ,
 
   } , 

   Container_Titre : {

    flexDirection : 'row' , 
    justifyContent : 'space-around' ,
   
   


   } ,

   Titre : {

    fontFamily : 'Inter Variable Text Thin' ,
    fontWeight : "bold" ,
    color: 'white' , 
    

    
  


   } , 

   Container_Photo : {

    // backgroundColor: '#e0e0e0',  // gris pâle intermédiaire
     flexDirection : 'row' , 
     justifyContent : 'center' ,



   } ,

   Photo : {


    paddingLeft : width * 0.1 ,
    width : width * 0.25 ,
    height : width * 0.25 ,
    borderRadius : (width * 0.25 / 2 ) ,






   } , 

   Container_Nom_Info : {

     flexDirection : 'row' ,
     justifyContent : 'center' , 



   } ,

   Nom_Info : {

    color : 'white' ,

   } ,

   Chiffre_Info : {

     color: 'white', // très foncé, totalement opaque


   } ,

   Container_Chiffre_Info : {
      
    flexDirection : 'row' ,
    justifyContent : 'center' , 

   }






})

export default styles 