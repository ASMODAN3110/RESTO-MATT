import React, { useState, useRef, useEffect, useCallback } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const Controlleur_Creation_Plat = ({ navigation }) => {

  const [nom_de_mon_plat, setNomDeMonPlat] = useState(''); // me permet de récupérer le nom de ma recette
  const [prix_de_mon_plat, setPrixDeMonPlat] = useState(''); // me  permet de récupérer le prix de mon plat
  const [description_de_mon_plat, setDescriptionDeMonPlat] = useState(''); // me permet de récupérer le temps de ma recette
  const [message_du_serveur, setMessageServeur] = useState('');
  const [imageBase64, setImageBase64] = useState(null);  // <== Nouvel état pour stocker image
  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');
  const [texte_de_l_image, setTexteDeLImage] = useState({
    texte : "" ,
    couleur : "" ,
  }) ; // ici je récupère le texte de l image
  
  const [input_nom_du_plat, setInputNomDuPlat] = useState({  

        marginTop: '10%',
        maxWidth: '95%',
        marginLeft: '0%',
        borderColor: 'green',
        placeholder: 'Poisson Fris',
        couleur_du_texte: 'gray',
        couleur_du_label: 'green',
        label: 'Nom',  

  })
  
  const [input_prix_du_plat, setInputPrixDuPlat] = useState({ 

        marginTop: '10%',
        maxWidth: '95%',
        marginLeft: '0%',
        borderColor: 'green',
        placeholder: '1500 fcfa',
        couleur_du_texte: 'gray',
        couleur_du_label: 'green',
        label: 'Prix', 

  })
  
  const [input_description, setInputDescription]= useState({ 

        marginTop: '10%',
        maxWidth: '95%',
        marginLeft: '0%',
        borderColor: 'green',
        placeholder: 'ce plat est inspiré des plats sud américain',
        couleur_du_texte: 'gray',
        couleur_du_label: 'green',
        label: 'Description', 

  })
  
  
  
  const ws_createur_de_plat = useRef(null); 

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
    
    ws_createur_de_plat.current = new WebSocket("ws://"+mon_addresse_ip+":"+mon_numero_de_port+"/restaurants_creation_de_plat/createur_de_plat");

    ws_createur_de_plat.current.onopen = () => {
      // websocket ouvert
    };

    ws_createur_de_plat.current.onmessage = (event) => {

      try {

        const data = JSON.parse(event.data);

        if (data.status === "success" && data.action === "redirect") {

           navigation.navigate(data.interface, { screen: data.ecran })
  
        } else if (data.message) {

         //  setMessageServeur(data.message); ici ce qui se passe est très simple à comprendre les données on été envoyée et il y a eu un problème avec l image
         setTexteDeLImage({
          texte : "réinsère ton image ou charge d image" ,
          couleur : "red" ,
         })

        }


      } catch (err) {

        setMessageServeur("Impossible d'établir la connexion au service veuillez réessayer plus tard.");

      }

    };


    ws_createur_de_plat.current.onerror = () => {

      setMessageServeur("Impossible d'établir la connexion au service veuillez réessayer plus tard.");

    };

    ws_createur_de_plat.current.onclose = () => {
      // websocket fermé
    };

    return () => {

      ws_createur_de_plat.current?.close();

    };

  }, [navigation]);

  const estVideOuPasUnEntier = (val) => {
    return (
      val == null || // null ou undefined
      (typeof val === 'string' && val.trim() === '') || // chaine vide ou espace
      isNaN(val) || // pas un nombre
      !Number.isInteger(Number(val)) // pas un entier meme après conversion

    )
  }

  const Verificateur_De_Mon_Plat = () => {

    const erreurs = {}


    if (typeof nom_de_mon_plat === "string" && nom_de_mon_plat.trim() === "") { // je vérifie que ma variable n est pas vide ou remplit avec des espaces

         erreurs.nom_de_mon_plat = "nom_de_mon_plat"
        
    }

    if (typeof description_de_mon_plat === "string" && description_de_mon_plat.trim() === "") { // je vérifie que ma variable n est pas vide ou remplit avec des espaces

         erreurs.description_de_mon_plat = "description_de_mon_plat"
       
    }

    if (estVideOuPasUnEntier(prix_de_mon_plat)) { // je vérifie que ma variable n est pas vide ou remplit avec des espaces

         erreurs.prix_de_mon_plat = "prix_de_mon_plat"

    }

    if ( typeof imageBase64 !== "string" ||  imageBase64.trim() === ""  ) {
        erreurs.imageBase64 = "imageBase64";
    }



    return erreurs

  }

  const Style_De_Base = useCallback( ()=> {

        setInputNomDuPlat({  

            marginTop: '10%',
            maxWidth: '95%',
            marginLeft: '0%',
            borderColor: 'green',
            placeholder: 'Poisson Fris',
            couleur_du_texte: 'gray',
            couleur_du_label: 'green',
            label: 'Nom',  

        })
  
        setInputPrixDuPlat({ 

            marginTop: '10%',
            maxWidth: '95%',
            marginLeft: '0%',
            borderColor: 'green',
            placeholder: '1500 fcfa',
            couleur_du_texte: 'gray',
            couleur_du_label: 'green',
            label: 'Prix', 

        })
  
        setInputDescription({ 

            marginTop: '10%',
            maxWidth: '95%',
            marginLeft: '0%',
            borderColor: 'green',
            placeholder: 'ce plat est inspiré des plats sud américain',
            couleur_du_texte: 'gray',
            couleur_du_label: 'green',
            label: 'Description', 

        })

        setTexteDeLImage({
          texte : "" ,
          couleur : "" ,
        })

  })

  const Afficheur_D_Erreur = useCallback( (erreurs)=>{
    
    Object.values(erreurs).forEach(mon_erreur => {
       
      if (mon_erreur === "nom_de_mon_plat") { 

        setInputNomDuPlat({  

            marginTop: '10%',
            maxWidth: '95%',
            marginLeft: '0%',
            borderColor: 'red',
            placeholder: 'Poisson Fris',
            couleur_du_texte: 'gray',
            couleur_du_label: 'red',
            label: 'Donne un nom à ton plat',  

        })

      }

      if (mon_erreur === "description_de_mon_plat") { 

        setInputDescription({ 

            marginTop: '10%',
            maxWidth: '95%',
            marginLeft: '0%',
            borderColor: 'red',
            placeholder: 'ce plat est inspiré des plats sud américain',
            couleur_du_texte: 'gray',
            couleur_du_label: 'red',
            label: 'Entre une description pour ton plat', 

        })

      }

      if (mon_erreur === "prix_de_mon_plat") {

        setInputPrixDuPlat({ 

            marginTop: '10%',
            maxWidth: '95%',
            marginLeft: '0%',
            borderColor: 'red',
            placeholder: '1500 fcfa',
            couleur_du_texte: 'gray',
            couleur_du_label: 'red',
            label: 'Entre un prix à ton plat en fcfa', 

        })

      }

      if (mon_erreur === "imageBase64") {

        setTexteDeLImage({
          texte : "Insère Ton Image" ,
          couleur : "red" ,
        })

      }

    });

  })


  const CreerMonPlat = useCallback(() => {
    
    Style_De_Base() // ici j appelle un réactualiseur de style 
    const erreurs = Verificateur_De_Mon_Plat() // j appelle mon vérificateur de recette enfin qu il fasse la validation de mes données
    Afficheur_D_Erreur(erreurs) // ceci me permet d afficher mes erreurs sur chaque input
    if (Object.keys(erreurs).length === 0) {

      if (ws_createur_de_plat.current?.readyState === WebSocket.OPEN) {

       

          const payload = {

            type: 'enregistrement',
            nom_de_mon_plat,
            prix_de_mon_plat,
            description_de_mon_plat,
            image_base64: imageBase64,  // on envoie aussi l'image ici
            "identifiant_du_restaurant" : identifiant_du_restaurant , // J envoie l identifiant du restaurant
            "nom_du_restaurant" : nom_du_restaurant , //  j envoie le nom du restaurant

          };

          ws_createur_de_plat.current.send(JSON.stringify(payload));

       

      } else {

        setMessageServeur("Impossible d'établir la connexion au service. Veuillez réessayer plus tard.");

      }

    }
   

  }, [nom_de_mon_plat , prix_de_mon_plat , description_de_mon_plat , imageBase64]);

  return {

    nom_de_mon_plat,
    setNomDeMonPlat,
    prix_de_mon_plat,
    setPrixDeMonPlat,
    description_de_mon_plat,
    setDescriptionDeMonPlat,
    imageBase64,
    setImageBase64,  // On expose le setter pour l'image aussi
    message_du_serveur,
    CreerMonPlat,
    texte_de_l_image ,
    input_nom_du_plat ,
    input_prix_du_plat ,
    input_description ,
   
  };

};
