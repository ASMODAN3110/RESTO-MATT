import { useEffect, useRef, useState, useCallback } from 'react';

export const useConnexionController = ({navigation}) => {
  const [nom_de_mon_restaurant, setNomDeMonRestaurant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [messageServeur, setMessageServeur] = useState('');

  const wsConnexion = useRef(null);

  useEffect(() => {
    wsConnexion.current = new WebSocket('ws://192.168.114.191:8000/restaurants/connexion');

    wsConnexion.current.onopen = () => {
      console.log('WS /connexion ouvert');
    };

    wsConnexion.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data); // WebSocket envoie TOUJOURS une string
        console.log('/connexion →', data);

        if (data.status === "success" && data.action === "redirect") {
          navigation.navigate('Barre_De_Navigation', { screen: data.interface });
        } else {
          setMessageServeur(data.message);
        }
      } catch (err) {
        console.error("Erreur de parsing JSON :", err);
        console.error("Contenu reçu :", event.data);
        setMessageServeur("Erreur inattendue du serveur.");
      }
    };



    wsConnexion.current.onerror = (e) => {
      console.error('WS /connexion erreur', e.message);
      setMessageServeur("Erreur de connexion WebSocket.");
    };

    wsConnexion.current.onclose = () => {
      console.log('WS /connexion fermé');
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
      console.log('Données de connexion envoyées');
    } else {
      console.warn('WS /connexion pas prêt');
      setMessageServeur("Connexion au serveur non disponible.");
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
