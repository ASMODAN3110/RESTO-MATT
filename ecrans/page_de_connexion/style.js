import { Dimensions, StyleSheet } from "react-native";
const {width,height} = Dimensions.get("window")

const styles = StyleSheet.create({


    Ma_Page : {

       flex : 1 , 
       backgroundColor : "white" , 

    } , 

    Container_Logo : {

        flexDirection : "column" ,
        marginTop : "10%" ,
        alignItems : "center" , 

    } ,

    Logo : {

       width : width * 0.2 ,
       height :  width * 0.2 ,
       borderRadius : width * 0.2/2 ,
      

    } , 

    Container_Titre_De_La_Page : {

       flexDirection : "row" , 
       justifyContent : "center" , 
       marginTop : "10%" , 

    } , 

    Titre_De_La_Page : {

       fontWeight : "bold" ,
       color : "gray" ,

    } , 

    Container_Des_Labels : {

        marginLeft : "10%" ,

    } , 

    Container_Forget_Password : {

        flexDirection : "row" , 
        width : "90%" , 
        paddingTop : "5%" , 
        paddingBottom : "5%" ,
        borderWidth : 0.5 ,
        marginTop : "5%" ,
        borderColor : "green" ,  
        borderRadius : 10 ,
        justifyContent : "center" ,
        marginBottom : "10%" , 

    } ,

    Forget_Password : {

       color : "gray" , 

    } ,

    Container_Composant_De_Ma_Page : {

      marginTop : "10%" ,

    },
 




})

export default styles 