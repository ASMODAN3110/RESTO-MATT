import { View, Text, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/Feather';
import { launchImageLibrary } from 'react-native-image-picker';
import styles from './style';

const Ajout_Bouton_Photo = ({ onImageSelected }) => {
  const [imageUri, setImageUri] = useState(null);

  const handleAddPhoto = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: true, // On récupère directement le base64
        quality: 1, // qualité maximale
      },
      (response) => {
        if (response.didCancel || response.errorCode) return;

        const asset = response.assets[0];
        const originalUri = asset.uri;
        const base64Data = asset.base64;

        setImageUri(originalUri);

        // Envoi direct du base64 au contrôleur
        onImageSelected?.(`data:${asset.type};base64,${base64Data}`);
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
