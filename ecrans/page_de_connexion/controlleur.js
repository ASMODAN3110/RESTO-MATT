import { useEffect, useRef, useState, useCallback } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useConnexionController = ({navigation}) => {
  const [nom_de_mon_restaurant, setNomDeMonRestaurant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [messageServeur, setMessageServeur] = useState('');

  const wsConnexion = useRef(null);

  const {
      
          mon_addresse_ip , 
          mon_numero_de_port ,
      
        } = addresse_du_serveur()

  useEffect(() => {
    wsConnexion.current = new WebSocket("ws://"+mon_addresse_ip+":"+mon_numero_de_port+"/restaurants_connexion/connexion") ; // création de mon websocket

    wsConnexion.current.onopen = () => {
      //console.log('WS /connexion ouvert'); mon websocket c est ouvert 
    };

    wsConnexion.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data); // WebSocket envoie TOUJOURS une string
        // console.log('/connexion →', data);

        if (data.status === "success" && data.action === "redirect") {

          const sauvegarderRestaurant = async (id, nom) => {

            try {

              await AsyncStorage.setItem('id_restaurant', id.toString())
              await AsyncStorage.setItem('nom_restaurant',nom)

            } catch (error) {

                // errreur lors de l enregistrement des informations
            }

          }
          sauvegarderRestaurant(data.identifiant_du_restaurant,data.nom_du_restaurant)
         navigation.navigate('Barre_De_Navigation', {
            screen: data.interface,
            params: {
              identifiant_du_restaurant: data.identifiant_du_restaurant,
              nom_du_restaurant: data.nom_du_restaurant,
            },
         });


        } else { 
          setMessageServeur(data.message);
        }
      } catch (err) {
       // console.error("Erreur de parsing JSON :", err);
       // console.error("Contenu reçu :", event.data);
       setMessageServeur("Impossible d'établir la connexion au service. Veuillez réessayer plus tard.");


      }
    };



    wsConnexion.current.onerror = (e) => {
      //console.error('WS /connexion erreur', e.message);
      setMessageServeur("Impossible d'établir la connexion au service. Veuillez réessayer plus tard.");

    };

    wsConnexion.current.onclose = () => {
      //console.log('WS /connexion fermé');
    };

    return () => {
      wsConnexion.current?.close();
    };
  }, [navigation]);

  const seConnecter = useCallback(() => {
    if (wsConnexion.current?.readyState === WebSocket.OPEN) {
      const payload = {
        type: 'connexion',
        nom_de_mon_restaurant,
        motDePasse
      };

      wsConnexion.current.send(JSON.stringify(payload));
      //console.log('Données de connexion envoyées');
    } else {
      //console.warn('WS /connexion pas prêt');
      setMessageServeur("Impossible d'établir la connexion au service. Veuillez réessayer plus tard.");

    }
  }, [nom_de_mon_restaurant, motDePasse]);

  return {
    nom_de_mon_restaurant,
    setNomDeMonRestaurant,
    motDePasse,
    setMotDePasse,
    messageServeur,
    seConnecter,
  };
};
