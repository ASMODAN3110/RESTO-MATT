import { View, Text, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/Feather';
import { launchImageLibrary } from 'react-native-image-picker';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import RNFS from 'react-native-fs';
import styles from './style';

const Ajout_Bouton_Photo = ({ onImageSelected }) => {
  const [imageUri, setImageUri] = useState(null);

  const handleAddPhoto = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
        includeBase64: false, // on va lire en base64 après resize
      },
      async (response) => {
        if (response.didCancel || response.errorCode) return;

        try {
          const asset = response.assets[0];
          const originalUri = asset.uri;
          const mimeType = asset.type || 'image/jpeg'; // fallback

          setImageUri(originalUri);

          // 1) Redimensionne l’image
          const resized = await ImageResizer.createResizedImage(
            originalUri,
            300,
            300,
            'JPEG',
            60
          );

          // 2) Lis la miniature en base64
          const base64Data = await RNFS.readFile(resized.uri, 'base64');

          // 3) Construit le string complet avec préfixe
          const fullBase64 = `data:${mimeType};base64,${base64Data}`;

          // 4) Remonte au parent
          onImageSelected?.(fullBase64);

        } catch (err) {
          console.error("Erreur image picker / resize :", err);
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
