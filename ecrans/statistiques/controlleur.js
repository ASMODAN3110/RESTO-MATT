import React, { useState, useRef, useEffect } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';



export const Activeur_De_La_Recherche_D_Info_Statistiques = ({ navigation }) => {

  const { mon_addresse_ip, mon_numero_de_port } = addresse_du_serveur();

  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');
  const [Le_Message_Du_Serveur, set_Le_Message_Du_Serveur] = useState('');
  const [Mon_Total_De_Commande, setTotalDeCommande] = useState('') // ceci va me permettre de contenir ma quantité total de commande
  const [Mon_Total_De_Commande_Valider, setTotalDeCommandeValider] = useState('') // ceci va me permettre de contenir ma quantité total de commande validées 
  const [Mon_Total_De_Commande_Refuser, setTotalDeCommandeRefuser] = useState('') // ceci va me permettre de contenir ma quantité total de commande refusées
  const [Mon_Total_De_Plat_Vendu,setTotalDePlatVendu] = useState('') // ceci va me permettre de contenir le nombre de plat total vendu par un restaurant
  const [Mon_Total_D_Argent,setTotal_D_Argent] = useState(0) // ceci va me permettre de contenir l argent que quelqu un c est fait grace a MATT


  const ws_recherche_des_informations_des_statistiques = useRef(null);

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

    const ws = new WebSocket(`ws://${mon_addresse_ip}:${mon_numero_de_port}/information_du_tableau_des_statistiques/recherche`);
    ws_recherche_des_informations_des_statistiques.current = ws;

    ws.onopen = () => {
      //console.log(' WebSocket ouvert');

      // Envoi immédiat après ouverture si l'ID est dispo
      if (identifiant_du_restaurant) {

        const mes_donnees = {
          type: 'recherche_des_statistiques',
          identifiant_du_restaurant: parseInt(identifiant_du_restaurant),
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

          // Set_Tableau_D_Info_Restaurant(data.Info_De_Mon_Restaurant);
          setTotalDeCommandeRefuser(data.total_commandes_refuser)
          setTotalDeCommandeValider(data.total_commandes_valider)
          setTotalDeCommande(data.total_de_commande)
          setTotalDePlatVendu(data.total_de_plat_vendu)
          setTotal_D_Argent(data.total_d_argent)
       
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
    Le_Message_Du_Serveur,
    set_Le_Message_Du_Serveur,
    Mon_Total_De_Commande ,
    Mon_Total_De_Commande_Valider ,
    Mon_Total_De_Commande_Refuser ,
    Mon_Total_De_Plat_Vendu ,
    Mon_Total_D_Argent ,
  
  };
};
