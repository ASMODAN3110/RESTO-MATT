 import React, { useState, useRef, useEffect } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';



export const Activeur_De_La_Recherche_Du_Tableau_De_Commande_Journaliere = ({ navigation }) => {

  const { mon_addresse_ip, mon_numero_de_port } = addresse_du_serveur();

  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');
  const [Le_Message_Du_Serveur, set_Le_Message_Du_Serveur] = useState('');
  const [Mon_Tableau_De_Commande_Journaliere, set_Mon_Tableau_De_Commande_Journaliere] = useState([]) // ceci représente le tableau ou seront stockés les informations de mon tableau de bord
  
  const ws_recherche_des_commandes_journaliere = useRef(null);

  // Récupération de l'identifiant du restaurant depuis le stockage local

  useEffect(() => {

    const recupererInfos = async () => {

      const id = await AsyncStorage.getItem('id_restaurant');
      const nom = await AsyncStorage.getItem('nom_restaurant');

      if (id !== null) setIdRestaurant(id);
      if (nom !== null) setNomRestaurant(nom);

    };

    recupererInfos();

  }, [navigation]);

  // Connexion WebSocket
  useEffect(() => {

    const ws = new WebSocket(`ws://${mon_addresse_ip}:${mon_numero_de_port}/information_du_tableau_de_commande_journaliere/recherche`);
    ws_recherche_des_commandes_journaliere.current = ws;

    ws.onopen = () => {
      //console.log(' WebSocket ouvert');

      // Envoi immédiat après ouverture si l'ID est dispo
      if (identifiant_du_restaurant) {

        const mes_donnees = {
          type: 'recherche_d_info_du_tableau_de_commande_journaliere',
          identifiant_du_restaurant: parseInt(identifiant_du_restaurant),
          nom_du_restaurant : nom_du_restaurant , 
        };

        //console.log(' Envoi des données :', mes_donnees);

        ws.send(JSON.stringify(mes_donnees));

      } else {

       // console.log(' Identifiant du restaurant non défini au moment de l’ouverture');

      }

    };

    ws.onmessage = (event) => {

      try {

        const data = JSON.parse(event.data);
        //console.log(' Message reçu du serveur :', data);
        
        if (data.status === 'success' && data.action === 'affichage' ||
      data.status === 'update') {

          const Mon_Tableau_De_Commande_Journaliere_inverser = data.Mon_Tableau_De_Commande_Journaliere.reverse()
          set_Mon_Tableau_De_Commande_Journaliere(Mon_Tableau_De_Commande_Journaliere_inverser)  // recuperation de mon tableau contenant mes commandes du jour 

          // Set_Tableau_D_Info_Restaurant(data.Info_De_Mon_Restaurant);
          // ici je change la valeur de ma commande journaliere

        } else {

         // console.log(' Erreur dans les données reçues ou action non attendue');

        }

      } catch (error) {

       // console.error(' Erreur lors du traitement du message du serveur :', error);
        // set_Le_Message_Du_Serveur('Erreur de traitement des données');

      }
    };

    ws.onerror = (e) => {
     // console.error(' WebSocket erreur :', e.message);
      //set_Le_Message_Du_Serveur('Erreur WebSocket');
    };

    ws.onclose = () => {
     // console.log('WebSocket fermé');
    };

    return () => {
      ws.close();
    };
  }, [mon_addresse_ip, mon_numero_de_port, identifiant_du_restaurant]);

  return {
    Le_Message_Du_Serveur ,
    set_Le_Message_Du_Serveur ,
    Mon_Tableau_De_Commande_Journaliere , 
    set_Mon_Tableau_De_Commande_Journaliere , 
   
  };
};
