import { Dimensions, StyleSheet } from "react-native";

const {width,height} = Dimensions.get("window") ; 


const styles = StyleSheet.create({



    Ma_conversation : {

        flexDirection : 'row' ,
        justifyContent : "space-between" ,

    } ,


    Mon_Inbox : {

        flexDirection : "row" ,
        marginTop : height * 0.025 ,
        
        borderRadius : width * 0.05 , 



    } , 

    Container_Heure : {

        marginTop : height * 0.05 ,
        flexDirection : 'column' ,
        justifyContent : 'space-around' ,

    } ,

    Le_Texte : {

        flexDirection : "column" , 
        marginLeft : width * 0.025 , 
        justifyContent : 'space-around' ,
    } , 


    Photo : {

        width : width * 0.15, 
        height : width * 0.15 ,
        borderRadius : width * 0.15/2 ,

    } , 

  

    Dernier_Message : {

      color: '#95BC9F', // Vert pastel doux

    } , 

    Container_Photo : {

        marginLeft : width * 0.025 ,

    } ,

    Heure : {

        marginRight : width * 0.025 ,
        color : 'gray' , 


    } ,

    Son_Nom : {

       color : '#397655' ,
       fontWeight : 'bold' ,
       
    } ,

    

   






})


export default styles 