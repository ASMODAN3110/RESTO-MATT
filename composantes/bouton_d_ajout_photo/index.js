import { View, Text, TouchableOpacity, Image } from 'react-native' ;
import React, { useState } from 'react' ;
import Icon from 'react-native-vector-icons/Feather' ;
import { launchImageLibrary } from 'react-native-image-picker' ;
import ImageResizer from '@bam.tech/react-native-image-resizer' ;
import RNFS from 'react-native-fs' ;
import styles from './style' ;

const Ajout_Bouton_Photo = ({ onImageSelected }) => {
  const [imageUri, setImageUri] = useState(null) 

  const handleAddPhoto = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      async (response) => {
        if (!response.didCancel && !response.errorCode) {
          try {
            const originalUri = response.assets[0].uri ;
            setImageUri(originalUri) ;

            // Redimensionner l'image
            const resizedImage = await ImageResizer.createResizedImage(
              originalUri,
              300,
              300,
              'JPEG',
              60
            );

            // Lire l'image redimensionnée en base64
            const base64Miniature = await RNFS.readFile(resizedImage.uri, 'base64');

            // Remonter la base64 au parent via callback
            if (onImageSelected) {
              onImageSelected(base64Miniature);
            }

          } catch (err) {
            // gérer l'erreur éventuellement
          }
        }
      }
    );
  };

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
  );
};

export default Ajout_Bouton_Photo;
