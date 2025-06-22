import { Dimensions, StyleSheet } from "react-native";

const {width,height} = Dimensions.get('window') ; 

const styles = StyleSheet.create({

    
     Container_Des_Filtres : {

        flexDirection : 'row' , 
        justifyContent : "space-around" ,
       
    } , 

    Container_Filtre : {


        marginTop : height * 0.025 ,
        backgroundColor : 'white' , 
        width : width * 0.2 ,
        backgroundColor: '#E6F4EA', // Vert pastel doux
        borderRadius : width * 0.1 , 
        flexDirection : 'row' , 
        justifyContent : 'center' , 
       

    } , 

    Icone_Filtre : {

      marginTop : height * 0.025 ,
      marginBottom : height * 0.025 ,



    } , 






})

export default styles