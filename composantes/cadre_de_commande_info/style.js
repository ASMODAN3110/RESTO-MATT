import { Dimensions, StyleSheet } from "react-native";


const {width,height} = Dimensions.get('window')

const styles = StyleSheet.create({

    Container_Du_Cadre : {

        flexDirection : "row" ,
        flexWrap : "wrap" ,

    } , 
    
    Cadre : {

        marginTop : height * 0.05 ,
        width : width * 0.9 ,
        height :  width * 0.3 ,
        marginLeft : width * 0.1/2 , 
        flexDirection : 'row' , 
      
    } , 

    Container_Photo : {


        flexDirection : 'column' , 
        


    } , 

    Photo : {

        width : width * 0.5 ,
        height :  width * 0.3 ,
        borderRadius : width * 0.02
      

    } , 

    Container_Info : {

        flexDirection : 'row' , 
       
        backgroundColor: '#E6F4EA', // Vert pastel doux

        width : width * 0.4 ,

        borderRadius : width * 0.02
       

    } , 


    Container_Info_Commande : {

        flexDirection : 'column' , 
        marginTop : width * 0.025 ,
        marginLeft : width * 0.025 ,
      
    } , 

    Titre_De_La_Commande : {
        
        fontWeight : 'bold' ,
        color : '#397655' , 
       
    } , 

    Nom_Du_Client : {

        color : 'gray' ,

    } , 


    Note_De_La_Commande : {

        color : '#4CAF50' , 

    } , 


   


    Etat_Commande : {
    
        color : '#14532D' ,
        
    } , 




 





})

export default styles 