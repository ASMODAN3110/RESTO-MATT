import React, { useState, useRef, useEffect, useCallback } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const Controlleur_Creation_Recette = ({ navigation }) => {

  const [nom_de_ma_recette, setNomDeMaRecette] = useState('');
  const [type_de_ma_recette, setTypeDeMaRecette] = useState('');
  const [temps_de_ma_recette, setTempsDeMaRecette] = useState('');
  const [ingredients_de_ma_recette, setIngredients_de_ma_recette] = useState([]);
  const [instructions_de_ma_recette, setInstructions_de_ma_recette] = useState([]);
  const [message_du_serveur, setMessageServeur] = useState('');
  const [imageBase64, setImageBase64] = useState(null);  // <== Nouvel état pour stocker image
  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');

  const ws_createur_de_recette = useRef(null); 

  const { 
      
          mon_addresse_ip ,
          mon_numero_de_port ,
      
  } = addresse_du_serveur()

  useEffect(() => {

    const recupererInfos = async () => {

      const id = await AsyncStorage.getItem('id_restaurant');
      const nom = await AsyncStorage.getItem('nom_restaurant');

      if (id !== null) setIdRestaurant(id);
      if (nom !== null) setNomRestaurant(nom);

    };

    recupererInfos();

  }, [navigation]);

  useEffect(() => {
    
    ws_createur_de_recette.current = new WebSocket("ws://"+mon_addresse_ip+":"+mon_numero_de_port+"/restaurants_creation_de_recette/createur_de_recette");

    ws_createur_de_recette.current.onopen = () => {
      // websocket ouvert
    };

    ws_createur_de_recette.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.status === "success" && data.action === "redirect") {
          navigation.navigate(data.interface);
        } else {
          setMessageServeur(data.message);
        }
      } catch (err) {
        setMessageServeur("Impossible d'établir la connexion au service veuillez réessayer plus tard.");
      }
    };

    ws_createur_de_recette.current.onerror = () => {
      setMessageServeur("Impossible d'établir la connexion au service veuillez réessayer plus tard.");
    };

    ws_createur_de_recette.current.onclose = () => {
      // websocket fermé
    };

    return () => {
      ws_createur_de_recette.current?.close();
    };
  }, [navigation]);

  const CreerMaRecette = useCallback(() => {
    if (ws_createur_de_recette.current?.readyState === WebSocket.OPEN) {
      const payload = {
        type: 'enregistrement',
        nom_de_ma_recette,
        type_de_ma_recette,
        temps_de_ma_recette,
        ingredients_de_ma_recette,
        instructions_de_ma_recette,
        image_base64: imageBase64,  // on envoie aussi l'image ici
        "identifiant_du_restaurant" : identifiant_du_restaurant , // J envoie l identifiant du restaurant
        "nom_du_restaurant" : nom_du_restaurant , //  j envoie le nom du restaurant

      };
      ws_createur_de_recette.current.send(JSON.stringify(payload));
    } else {
      setMessageServeur("Impossible d'établir la connexion au service. Veuillez réessayer plus tard.");
    }
  }, [nom_de_ma_recette, type_de_ma_recette, temps_de_ma_recette, ingredients_de_ma_recette, instructions_de_ma_recette, imageBase64]);

  return {
    nom_de_ma_recette,
    setNomDeMaRecette,
    type_de_ma_recette,
    setTypeDeMaRecette,
    temps_de_ma_recette,
    setTempsDeMaRecette,
    ingredients_de_ma_recette,
    setIngredients_de_ma_recette,
    instructions_de_ma_recette,
    setInstructions_de_ma_recette,
    message_du_serveur,
    CreerMaRecette,
    ws_createur_de_recette,
    setImageBase64,  // On expose le setter pour l'image aussi
  };
};
