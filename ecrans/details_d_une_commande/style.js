import { Dimensions , StyleSheet } from "react-native";
const {width,height} = Dimensions.get('window')


const styles = StyleSheet.create({


    Ma_Page : {
        flex: 1, // ← remplit tout l'écran
        backgroundColor: 'white',
       
    } , 

    
    Ma_Scrolliview : {

      paddingBottom: height * 0.1  ,


    },


})

export default styles 