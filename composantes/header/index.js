import { View, Text , Image, TouchableOpacity} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import { Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Import des icônes Ionicons
import styles from './style';

const { width } = Dimensions.get('window');


const Mon_Header = ({titre_de_mon_header,navigation}) => {

  
   // Définis ici les variables pour l’icône
  const focused = true; // ou false pour tester
  const size =  width * 0.08 ;

  const color = focused ? 'gray' : '#3B7A57'; // vert basilic ou gris

  const iconName = focused ? 'settings' : 'settings-outline';


  return (

        <View style={styles.Header} >

            <View style={styles.HeaderFirstPart}>

            <TouchableOpacity onPress={()=>  navigation.navigate('Barre_De_Navigation', { screen: 'Plus' })}>
               <Image source={require('../../assets/jpg/MattLogo.jpg')} style={styles.logo}/>
            </TouchableOpacity>
           
            <Text style={styles.titre}>{titre_de_mon_header}</Text>
        
            </View> 

        
            <View>
                {/* Ici l’icône avec nom, taille et couleur */}

            <TouchableOpacity onPress={()=>{navigation.navigate("Parametres")}}>
               <Ionicons  name={iconName} size={size} color={color} />
            </TouchableOpacity>
            
            
            </View>


        </View>

  )

}

export default Mon_Header