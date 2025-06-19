import { Dimensions, StyleSheet } from "react-native";

const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({

    Ma_Page : {

        flex : 1 ,
        backgroundColor : "white" , 
       
    } ,

    Container_Du_Titre : {

        marginBottom : 40 ,

    } ,

    Titre : {

       color : "gray" ,
       fontSize : 20 , 
       marginLeft : "5%" ,
       

    } , 

    Titre_Ingredient : {

       color : "gray" , 
       marginLeft : "5%" ,
       marginTop : 20 ,

        

    } ,

    Container_Alignement : {

        flexDirection : "row" ,
        justifyContent : "space-between" ,
        marginTop : "5%",
        marginLeft : "5%" ,
        marginRight : "10%" ,



    } ,

    FirstElement : {

        width : "50%" ,

    } , 

    Toute_Ma_Page : {

        flexDirection : "column" ,
       
        marginTop : "10%" ,
        marginRight : "2.5%" ,
        marginLeft : "5%" ,
    }




    
      




})

export default styles 