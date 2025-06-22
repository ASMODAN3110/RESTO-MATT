import { StyleSheet , Dimensions } from "react-native";

const {width,height} = Dimensions.get("window") ; 

const styles = StyleSheet.create({

    Control_Du_Plat : {

        flexDirection : "row" ,
        justifyContent : "space-between" ,
        marginBottom : height * 0.025 ,
        borderColor : "rgba(168, 230, 207, 0.3)" ,
        borderRadius : width * 0.02 , 
        borderWidth : 1 ,

    } , 

    Container_Du_Nom : {

        flexDirection : "column" ,
        justifyContent : "center" ,
      
    } , 

    Nom : {
      color : "gray" ,
    } ,

    Image_Plat : {

        width : width * 0.3 ,
        height : width * 0.2 , 
        borderRadius : width * 0.01 , 

    } ,

    Changeur_D_Etat : {

        flexDirection : "column" ,
        justifyContent : "center" ,

    } , 

    Aligneur_Vertical : {
         
        flexDirection : "row" , 

    } ,

    Aligneur_Horizontal : {

        flexDirection : "column" ,
        justifyContent : "center" ,

    } , 

    Couleur_De_Tiret : {

       color : "gray" ,

    } ,

    Container_Du_Switch : {

        flexDirection : "column" , 
        justifyContent : "center" ,

    } ,

})

export default styles