import { Dimensions , StyleSheet } from "react-native";

const {width,height} = Dimensions.get("window") ;

const styles = StyleSheet.create({

  

    Ma_Disposition_De_Cadre : {

        flexDirection : "row" , 
        justifyContent : "space-around" , 
        flexWrap : "wrap" , 
        marginTop : height * 0.05 , 
        
    } , 

    Mon_Container_Cadre : {

       backgroundColor : '#95BC9F' , 
       width : width * 0.35 , 
       borderRadius : width * 0.02 , 
       flexDirection : "row" , 
       height : height * 0.1 , 
       justifyContent : "space-around" , 
       alignItems : "center" , 
       marginBottom : height * 0.05 ,

    } ,
    
    
    Mon_Container_Titre : {

      

    } , 

    Mon_Container_Info : {



    } , 

    Mon_Titre : {

        color : "white" , 
        fontWeight : "bold" , 

    } ,

    Mon_Info : {

        color : "white" , 

    } , 




})

export default styles 