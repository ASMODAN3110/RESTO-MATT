import { View, Text , Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style';

const Options = ({navigation,Mon_Tableau_D_Options}) => {

  return (

    <View style = {styles.Ma_Page}>

        <View style = {styles.Container_Cadre}>

            {Mon_Tableau_D_Options.map((Mon_Option,index_Mon_Option) =>(

            <View key = {index_Mon_Option} style = {styles.Cadre}>

                <TouchableOpacity onPress = { ()=>navigation.navigate(Mon_Option.lien_de_ma_page) } >

                    <View style={styles.Container_Photo}>
                    
                        {/*ici je vais mettre la photo de ce que je considère comme photo representant la page*/}
                    
                        <Image source = {Mon_Option.mon_image} style={styles.Photo}/>

                    </View>

                    <View style = {styles.Container_Titre_Page}>
                    
                        {/*ici je vais mettre le titre de la page a laquelle je vais accéder*/}

                        <Text style = {styles.Titre_Page}>{Mon_Option.titre}</Text>

                    </View>

                </TouchableOpacity>

            </View>

            ))}

        </View>

    </View>

  )

}

export default Options