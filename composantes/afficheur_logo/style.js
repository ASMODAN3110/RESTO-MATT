import { Dimensions, StyleSheet } from "react-native";

const {width,height} = Dimensions.get("window") ;

const styles  = StyleSheet.create({

    Mon_Container_Logo : {

        marginTop : height * 0.05 , 
        flexDirection : "row" ,
        justifyContent : "center" , 


    } , 

    Mon_Logo : {

        width : width * 0.2 , 
        height : width * 0.2 ,
        borderRadius : width * 0.2 / 2 , 
        

    } , 



})

export default styles