import { StyleSheet , Dimensions } from "react-native";

const {width , height} = Dimensions.get('window') ; 

const styles = StyleSheet.create({

  Ma_Page : {

    backgroundColor:"white" ,
    flex : 1 ,

  } ,


  Ma_Scrolliview : {

    paddingBottom: height * 0.1  ,

  },

 

})


export default styles 