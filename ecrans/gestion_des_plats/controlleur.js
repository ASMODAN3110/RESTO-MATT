import React, { useState, useRef, useEffect } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export const Activeur_De_La_Recherche_Du_Tableau_De_Plats = ({ navigation }) => {
  const { mon_addresse_ip, mon_numero_de_port } = addresse_du_serveur();

  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');
  const [Le_Message_Du_Serveur, set_Le_Message_Du_Serveur] = useState('');
  const [Mon_Tableau_De_Plat, set_Mon_Tableau_De_Plat] = useState([]);
  const ws_recherche_des_plats = useRef(null);

  // récupération id/nom
  useEffect(() => {
    const recupererInfos = async () => {
      const id = await AsyncStorage.getItem('id_restaurant');
      const nom = await AsyncStorage.getItem('nom_restaurant');
      if (id !== null) setIdRestaurant(id);
      if (nom !== null) setNomRestaurant(nom);
    };
    recupererInfos();
  }, [navigation]);

  // websocket
  useEffect(() => {
    const ws = new WebSocket(`ws://${mon_addresse_ip}:${mon_numero_de_port}/information_du_tableau_de_plat/recherche`);
    ws_recherche_des_plats.current = ws;

    ws.onopen = () => {
      if (identifiant_du_restaurant) {
        const mes_donnees = {
          type: 'recherche_d_info_du_tableau_de_plats',
          identifiant_du_restaurant: parseInt(identifiant_du_restaurant),
          nom_du_restaurant: nom_du_restaurant,
        };
        ws.send(JSON.stringify(mes_donnees));
      }
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if ((data.status === 'success' && data.action === 'affichage') || data.status === 'update') {
          set_Mon_Tableau_De_Plat(Array.isArray(data.Mon_Tableau_De_Plat) ? data.Mon_Tableau_De_Plat : []);
        }
      } catch (error) { }
    };

    return () => {
      ws.close();
    };
  }, [mon_addresse_ip, mon_numero_de_port, identifiant_du_restaurant]);

  // mise à jour optimiste locale
  const optimisticUpdateLocal = (platId, changes) => {
    set_Mon_Tableau_De_Plat(prev =>
      prev.map(p => (p.id === platId ? { ...p, ...changes } : p))
    );
  };

  // update disponibilité par id (toggle)
  const updateDisponibiliteById = async (platId, isOpen) => {
    const plat = Mon_Tableau_De_Plat.find(p => p.id === platId);
    if (!plat) {
      console.warn('plat introuvable localement', platId);
      return;
    }
    
    // Optimistic update local
    optimisticUpdateLocal(platId, { etat_du_switch: isOpen ? 'oui' : 'non' });

    try {
      const url = `http://${mon_addresse_ip}:${mon_numero_de_port}/mise_a_jour_d_un_plat/plats/${platId}/toggle_disponibilite`;
      const res = await fetch(url, { method: 'PUT' });
      
      if (!res.ok) {
        throw new Error(`Erreur HTTP! statut: ${res.status}`);
      }
    } catch (err) {
      console.error('Erreur maj disponibilité :', err);
      // revert
      optimisticUpdateLocal(platId, { etat_du_switch: plat.etat_du_switch });
      //Alert.alert('Erreur', "Impossible de mettre à jour la disponibilité");
    }
  };

  // update affichage par id (toggle) - CORRIGÉ
  const updateAffichageById = async (platId) => {
    const plat = Mon_Tableau_De_Plat.find(p => p.id === platId);
    if (!plat) {
      console.warn('plat introuvable localement', platId);
      return;
    }
    
    // déduction de la nouvelle valeur d'affichage (toggle oui/non)
    const currentTexte = plat.bouton_d_affichage?.texte ?? '';
    const nouvelAffichage = currentTexte === 'afficher' ? 'non' : 'oui';

    // Optimistic update local
    const nouvelBouton = {
      ...plat.bouton_d_affichage,
      texte: nouvelAffichage === 'oui' ? 'afficher' : 'désafficher',
      couleur: nouvelAffichage === 'oui' ? 'green' : 'red',
    };
    optimisticUpdateLocal(platId, { bouton_d_affichage: nouvelBouton });

    try {
      const url = `http://${mon_addresse_ip}:${mon_numero_de_port}/mise_a_jour_d_un_plat/plats/${platId}/toggle_affichage`;
      const res = await fetch(url, { method: 'PUT' });
      
      if (!res.ok) {
        throw new Error(`Erreur HTTP! statut: ${res.status}`);
      }
    } catch (err) {
      console.error('Erreur maj affichage :', err);
      // revert
      optimisticUpdateLocal(platId, { bouton_d_affichage: plat.bouton_d_affichage });
      //Alert.alert('Erreur', "Impossible de mettre à jour l'affichage");
    }
  };

  return {
    Le_Message_Du_Serveur,
    set_Le_Message_Du_Serveur,
    Mon_Tableau_De_Plat,
    set_Mon_Tableau_De_Plat,
    updateDisponibiliteById,
    updateAffichageById,
  };
};