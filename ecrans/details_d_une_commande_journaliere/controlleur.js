 import React, { useState, useRef, useEffect , useCallback } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';



export const Activeur_De_L_Envoi_De_L_Etat_De_La_Commande = ({ navigation }) => {

  const { mon_addresse_ip, mon_numero_de_port } = addresse_du_serveur();

  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');
  const [Le_Message_Du_Serveur, set_Le_Message_Du_Serveur] = useState('');
  const [bouton_accepter_la_commande, set_bouton_accepter_la_commande] = useState({
    largeur: '40%',
    couleur: 'green',
    couleur_du_texte: 'white',
    texte: 'Accepter',
  }) // création de mon bouton qui va envoyer si j ai accepter la demande
  const [bouton_refuser_la_commande, set_bouton_refuser_la_commande] = useState({
    largeur: '40%',
    couleur: 'red',
    couleur_du_texte: 'white',
    texte: 'Refuser',
  }) // création de mon bouton qui va envoyer si j ai accepter la demande

  // maintenant moi je vais déclarer le useState qui va me permettre de garder l identifiant de la commande en cours

  const [identifiant_de_la_commande, set_identifiant_de_la_commande] = useState('') // ceci me permet de définir mon idenfiant de la commande qui est actuellement afficher
  const [id_de_la_redistribution, set_id_de_la_redistribution] = useState('') // ceci me permet de définir mon identiant de la redistribution

  const ws_envoi_de_l_etat_de_la_commande = useRef(null);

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

    const ws = new WebSocket(`ws://${mon_addresse_ip}:${mon_numero_de_port}/envoi_de_l_etat_de_la_commande/envoyeur`);
    ws_envoi_de_l_etat_de_la_commande.current = ws;

    ws.onopen = () => {
      //console.log(' WebSocket ouvert');

    };

    ws.onmessage = (event) => {

      try {

        const data = JSON.parse(event.data);
        //console.log(' Message reçu du serveur :', data);
        
        if (data.status === 'success' && data.action === 'desaffichage' ||
      data.status === 'update') {

          // set_Mon_Tableau_De_Commande_Journaliere(Mon_Tableau_De_Commande_Journaliere_inverser)  // recuperation de mon tableau contenant mes commandes du jour 

          // Set_Tableau_D_Info_Restaurant(data.Info_De_Mon_Restaurant);
          // ici je change la valeur de ma commande journaliere

          // j enleve les deux boutons qui sont là
          set_bouton_accepter_la_commande({}) // j enlève le bouton qui permet d accepter
          set_bouton_refuser_la_commande({}) // j enlève le bouton qui permet de refuser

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
  }, []);

  const Accepter_La_Commande = useCallback(() => {

      if (ws_envoi_de_l_etat_de_la_commande.current?.readyState === WebSocket.OPEN) {

        const mes_donnees = {

            type: 'enregistrement_de_l_etat_de_la_commande', // le type désignant la nature du websocket
            identifiant_du_restaurant: parseInt(identifiant_du_restaurant), // l identifiant du restaurant
            nom_du_restaurant : nom_du_restaurant ,  // le nom du restaurant
            identifiant_de_la_commande : identifiant_de_la_commande , // identifiant de la commande
            etat_de_ma_commande : 'commande_accepter' , // etat de la commande
            id_de_la_redistribution : id_de_la_redistribution , // la redistribution qui a été refusé


        };

        //console.log(' Envoi des données :', mes_donnees);

       ws_envoi_de_l_etat_de_la_commande.current?.send(JSON.stringify(mes_donnees));
  
       
        //console.log('Données de connexion envoyées');
      } else {
        //console.warn('WS /connexion pas prêt');
        setMessageServeur("Impossible d'établir la connexion au service. Veuillez réessayer plus tard.");
  
      }
  }, [identifiant_du_restaurant, nom_du_restaurant , identifiant_de_la_commande ]);

  const Refuser_La_Commande = useCallback(() => {

      if (ws_envoi_de_l_etat_de_la_commande.current?.readyState === WebSocket.OPEN) {

        const mes_donnees = {

            type: 'enregistrement_de_l_etat_de_la_commande', // le type désignant la nature du websocket
            identifiant_du_restaurant: parseInt(identifiant_du_restaurant), // l identifiant du restaurant
            nom_du_restaurant : nom_du_restaurant ,  // le nom du restaurant
            identifiant_de_la_commande : identifiant_de_la_commande , // identifiant de la commande
            etat_de_ma_commande : 'commande_refuser' , // etat de la commande
            id_de_la_redistribution : id_de_la_redistribution , // la redistribution qui a été refusé

        };


        //console.log(' Envoi des données :', mes_donnees);

        ws_envoi_de_l_etat_de_la_commande.current?.send(JSON.stringify(mes_donnees));
  
      
        //console.log('Données de connexion envoyées');
      } else {
        //console.warn('WS /connexion pas prêt');
        setMessageServeur("Impossible d'établir la connexion au service. Veuillez réessayer plus tard.");
  
      }
  }, [identifiant_du_restaurant, nom_du_restaurant , identifiant_de_la_commande ]);


  return {

    Le_Message_Du_Serveur ,
    set_Le_Message_Du_Serveur ,
    set_identifiant_de_la_commande ,
    set_id_de_la_redistribution ,
    bouton_accepter_la_commande ,
    bouton_refuser_la_commande ,
    Accepter_La_Commande , 
    Refuser_La_Commande ,
   
   
  };

};
