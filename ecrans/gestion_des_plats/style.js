import { Dimensions, StyleSheet } from "react-native";
 
const {width,height} = Dimensions.get("window") 

const styles = StyleSheet.create({

    Ma_Page : {

        flex : 1 , 
        backgroundColor : "white" , 
       

    } , 

    Ma_Scrolliview : {

        paddingTop : height * 0.05
    }
 
})

export default styles 