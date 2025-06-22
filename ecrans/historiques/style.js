import { Dimensions, StyleSheet } from "react-native";

const {width,height} = Dimensions.get('window') ; 

const styles = StyleSheet.create({


    Ma_Page : {

      backgroundColor : 'white' ,
      flex : 1 ,
    
    } ,


    Ma_FlatList : {


        paddingBottom: height * 0.25  ,


    } ,

    Container_Des_Filtres : {

        flexDirection : 'row' , 

    } , 

    Container_Filtre : {


        marginTop : height * 0.025 ,
        backgroundColor : 'white' , 
        width : width * 0.4 ,
        marginLeft : width * 0.1/2 , 
        borderColor : '#ACE7A3' ,
        borderWidth : 2 ,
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