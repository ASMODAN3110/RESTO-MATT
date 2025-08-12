import { View, Text, Image } from 'react-native';
import React from 'react';
import styles from './style';
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image';
import Lien_Texte from '../../composantes/lien_texte';
import Mon_Switch from '../../composantes/switch';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';

const Etat_D_Un_Plat = ({ 
  Mon_Tableau_de_plat,
  updateDisponibiliteById,
  updateAffichageById 
}) => {
  return (
    <View>
      {Mon_Tableau_de_plat.map((Mon_plat, index_plat) => (
        <View key={index_plat} style={styles.Control_Du_Plat}>

          <View style={styles.Container_Image_Plat}>
            <Image style={styles.Image_Plat} source={{ uri: Mon_plat.image }} />
          </View>

          <View style={styles.Container_Du_Nom}>
            <Text style={styles.Nom}>{Mon_plat.nom}</Text>
          </View>

          <View style={styles.Container_Du_Switch}>
            <Mon_Switch
              disponibilite={Mon_plat.etat_du_switch}
              onToggleExternal={(isOpen) => updateDisponibiliteById(Mon_plat.id, isOpen)}
              platId={Mon_plat.id}
              idDuRestaurant={Mon_plat.id_du_restaurant}
            />
          </View>

          <View style={styles.Changeur_D_Etat}>
            <Mon_Bouton_Sans_Image
              mon_bouton={Mon_plat.bouton_d_affichage}
              onPress={() => updateAffichageById(Mon_plat.id)}
            />
          </View>

        </View>
      ))}
    </View>
  );
};

export default Etat_D_Un_Plat;