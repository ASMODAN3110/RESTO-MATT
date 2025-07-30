import React, { useState, useRef, useEffect } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';



export const Activeur_De_La_Recherche_D_Info_Du_Tableau_De_Bord = ({ navigation }) => {

  const { mon_addresse_ip, mon_numero_de_port } = addresse_du_serveur();

  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');
  const [Le_Message_Du_Serveur, set_Le_Message_Du_Serveur] = useState('');
  const [Mon_Tableau_De_Bord, setMonTableauDeBord] = useState({}) // ceci représente le tableau ou seront stockés les informations de mon tableau de bord
  const [Mon_Total_De_Commande, setTotalDeCommande] = useState('') // ceci va me permettre de contenir ma quantité total de commande
  const [Mon_Total_De_Commande_Valider, setTotalDeCommandeValider] = useState('') // ceci va me permettre de contenir ma quantité total de commande validées 
  const [Mon_Total_De_Commande_Refuser, setTotalDeCommandeRefuser] = useState('') // ceci va me permettre de contenir ma quantité total de commande refusées
  const [Mon_Total_De_Commande_En_Attente,setTotalDeCommandeEnAttente] = useState('') // ceci va me permettre de contenir ma quantité total de commande en attente
  const [Mon_Total_De_Livraison,setTotalDeLivraison] = useState('') // ici je  j ai déclaré mon usestate qui va me permettre d afficher le nombre total de livraison
  const [Mon_Total_De_Livraison_Livrer,setTotalDeLivraisonLivrer] = useState('') // ici j ai déclaré mon usestate qui va me permettre d afficher le nombre de livraison au total
  const [Mon_Total_De_Livraison_Non_Pris_En_Charge,setTotalDeLivraisonNonPrisEnCharge] = useState('') // ici j ai déclaré mon usestate qui va me permettre d afficher le nombre de livraison refuser
  const [Mon_Total_De_Livraison_En_Cours,setTotalDeLivraisonEnCours] = useState('') // ici j ai déclaré mon usestate qui va me permettre d afficher le nombre de nombre livraison en attente

  const ws_recherche_des_informations_du_tableau_de_bord = useRef(null);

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

    const ws = new WebSocket(`ws://${mon_addresse_ip}:${mon_numero_de_port}/information_du_tableau_de_bord/recherche`);
    ws_recherche_des_informations_du_tableau_de_bord.current = ws;

    ws.onopen = () => {
      //console.log(' WebSocket ouvert');

      // Envoi immédiat après ouverture si l'ID est dispo
      if (identifiant_du_restaurant) {

        const mes_donnees = {
          type: 'recherche_d_info_du_tableau_de_bord',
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
          setTotalDeCommandeEnAttente(data.total_de_commande_en_attente)
          setTotalDeCommandeRefuser(data.total_commandes_refuser)
          setTotalDeCommandeValider(data.total_commandes_valider)
          setTotalDeCommande(data.total_de_commande)
          setTotalDeLivraison(data.total_de_livraison)
          setTotalDeLivraisonLivrer(data.total_de_commande_livraison_livrer)
          setTotalDeLivraisonNonPrisEnCharge(data.total_de_commande_livraison_non_prise_en_charge)
          setTotalDeLivraisonEnCours(data.total_de_commande_livraison_en_cours)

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
    Mon_Tableau_De_Bord , 
    setMonTableauDeBord ,
    Mon_Total_De_Commande ,
    Mon_Total_De_Commande_Valider ,
    Mon_Total_De_Commande_Refuser ,
    Mon_Total_De_Commande_En_Attente ,
    Mon_Total_De_Livraison ,
    Mon_Total_De_Livraison_Livrer ,
    Mon_Total_De_Livraison_En_Cours ,
    Mon_Total_De_Livraison_Non_Pris_En_Charge ,
  };
};
