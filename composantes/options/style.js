import { Dimensions, StyleSheet } from "react-native";


const {width , height} = Dimensions.get('window') ; 



const styles = StyleSheet.create({

    Ma_Page : {

      backgroundColor : 'white' ,
      
    } ,
   

  
   Container_Cadre : {

    flexDirection : 'row' , 
    flexWrap : "wrap" ,
   
      

   } ,
   
   Cadre : {

     flexDirection : 'column' , 
     width : width * 0.4 ,
     borderRadius: height * 0.02, // (Optionnel) coins arrondis pour l’esthétique
     justifyContent : "space-between" , 
     marginLeft : width * 0.2/3 ,
     marginBottom :  height  * 0.02 ,
     marginTop : height * 0.02 , 
   
    
     
   } , 

   Container_Photo : {

    // backgroundColor: '#e0e0e0',  // gris pâle intermédiaire
     flexDirection : 'row' , 
    
     paddingBottom : height * 0.01 ,
     height : height * 0.15 , 



   } ,

   Photo : {

 
    width : width * 0.4 ,
    height : height * 0.15 , 
    borderRadius: height * 0.02, // (Optionnel) coins arrondis pour l’esthétique
    


   } , 

   Container_Titre_Page : {

     flexDirection : 'row' ,
     paddingLeft : width * 0.05 ,
     paddingBottom : height * 0.01 ,
     justifyContent : 'flex-start' ,



   } ,

   Titre_Page : {

    color : '#95BC9F' ,

   } ,


   Container_Description_Page : {
      
        flexDirection : 'row' ,
        paddingLeft : width * 0.05 ,
        paddingBottom : height * 0.01 ,
       

   } ,

   Description_Page : {

     color: 'gray', // très foncé, totalement opaque


   } ,

 




})

export default styles