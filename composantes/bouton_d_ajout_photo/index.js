import { View, Text , TouchableOpacity , StyleSheet , Image } from 'react-native'
import React , {useState} from 'react'
import Icon from 'react-native-vector-icons/Feather'
import { launchImageLibrary , launchCamera } from 'react-native-image-picker'
import styles from './style'

const Ajout_Bouton_Photo = () => {

    const [imageUri, setImageUri] = useState(null) ;

    const handleAddPhoto  = () => {

        launchImageLibrary(

            {
                mediaType : 'photo' ,
                quality : 1 ,
            } ,
            (response) => {

                if (!response.didCancel && !response.errorCode) {
                const uri = response.assets[0].uri ;
                setImageUri(uri) ;
                }
            }
    
        ) ; 

    } ;
   

  

  return (
    <TouchableOpacity style={styles.container} onPress={handleAddPhoto}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : (
        <>
          <Icon name="camera" size={30} color="#2e7d32" />
          <Text style={styles.text}>+ Add Photo</Text>
        </>
      )}
    </TouchableOpacity>
  )
}

export default Ajout_Bouton_Photo