import { Dimensions, StyleSheet } from "react-native";

const {width,height} = Dimensions.get("window") ; 


const styles = StyleSheet.create({

    Ma_ScrollView : {

        paddingBottom : height * 0.05 ,

    } , 


    Ma_page : {

        backgroundColor : "white" , 
        flex : 1 ,
        
    } , 

    Mon_Input : {

       marginTop : height * 0.025 ,
       borderRadius : width * 0.025 ,
       borderColor : "gray" , 
       borderWidth : width * 0.00125 ,
       color : "black" ,
       maxWidth : "95%" ,
       marginLeft : "2.5%"
    } , 

  

})


export default styles 