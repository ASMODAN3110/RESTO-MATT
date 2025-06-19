import { View, Text , Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style';

const Options = ({navigation,FirstOption,SecondOption}) => {
  return (


        <View style = {styles.Ma_Page}>

            <View style = {styles.Container_Cadre}>

            
                <View style = {styles.Cadre}>

                    <TouchableOpacity onPress = { ()=>navigation.navigate(FirstOption["lien_de_ma_page"]) } >



                        <View style={styles.Container_Photo}>
                        
                            {/*ici je vais mettre la photo de ce que je considère comme photo representant la page*/}
                        
                            <Image source = {FirstOption["mon_image"]} style={styles.Photo}/>


                        </View>


                        <View style = {styles.Container_Titre_Page}>
                        
                        {/*ici je vais mettre le titre de la page a laquelle je vais accéder*/}

                        <Text style = {styles.Titre_Page}>{FirstOption["titre"]}</Text>

                        </View>


                    
                    </TouchableOpacity>


                    
                    
                </View>


                <View style = {styles.Cadre}>

                    <TouchableOpacity onPress = { ()=>navigation.navigate(SecondOption["lien_de_ma_page"]) } >



                        <View style={styles.Container_Photo}>
                        
                            {/*ici je vais mettre la photo de ce que je considère comme photo representant la page*/}
                        
                            <Image source = {SecondOption["mon_image"]} style={styles.Photo}/>


                        </View>


                        <View style = {styles.Container_Titre_Page}>
                        
                        {/*ici je vais mettre le titre de la page a laquelle je vais accéder*/}

                        <Text style = {styles.Titre_Page}>{SecondOption["titre"]}</Text>

                        </View>



                    </TouchableOpacity>


                    
                    
                </View>


        
        
                    
        
        
            </View>



            
        </View>

       

  )
}

export default Options