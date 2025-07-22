import React, { useState, useRef, useEffect, useCallback } from 'react';
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const Controlleur_Creation_Recette = ({ navigation }) => {

  const [nom_de_ma_recette, setNomDeMaRecette] = useState(''); // me permet de récupérer le nom de ma recette
  const [type_de_ma_recette, setTypeDeMaRecette] = useState(''); // me  permet de récupérer la catégorie ou le type de ma recette
  const [temps_de_ma_recette, setTempsDeMaRecette] = useState(''); // me permet de récupérer le temps de ma recette
  const [ingredients_de_ma_recette, setIngredients_de_ma_recette] = useState([]); // me permet de récupérer les ingrédients de ma recette
  const [instructions_de_ma_recette, setInstructions_de_ma_recette] = useState([]);
  const [message_du_serveur, setMessageServeur] = useState('');
  const [imageBase64, setImageBase64] = useState(null);  // <== Nouvel état pour stocker image
  const [identifiant_du_restaurant, setIdRestaurant] = useState(null);
  const [nom_du_restaurant, setNomRestaurant] = useState('');
  const [texte_de_l_image, setTexteDeLImage] = useState({
    texte : "" ,
    couleur : "" ,
  }) ; // ici je récupère le texte de l image
  const [texte_des_ingredients, setTexteDesIngredients] = useState({
    texte : "Ingrédients" , 
    couleur : "gray" ,
  }) // ici je récupère le texte des ingrédients
  const [texte_des_etapes,setTexteDesEtapes] = useState({
    texte : "Etapes" , 
    couleur : "gray" ,
  })
  
  const [input_nom_de_ma_recette, setInputNomDeMaRecette] = useState({
  
      marginTop : "" ,
      maxWidth : "90%" ,
      marginLeft : "5%" , 
      borderColor : "green" ,
      placeholder : "" ,
      couleur_du_texte : "gray" , 
      couleur_du_label : "gray" ,
      label : "Nom" ,
  
  })
  
  const [input_type_de_ma_recette, setInputTypeDeMaRecette] = useState({
  
      marginTop : "5%" ,
      maxWidth : "100%" ,
      marginLeft : "5%" , 
      borderColor : "green" ,
      placeholder : "" ,
      couleur_du_texte : "gray" , 
      couleur_du_label : "gray" ,
      label : "Catégorie" , 
  
  })
  
  const [input_temps_de_preparation, setInputTempsDePreparation]= useState({
  
      marginTop : "5%" ,
      maxWidth : "100%" ,
      marginLeft : "5%" , 
      borderColor : "green" ,
      placeholder : "10" ,
      couleur_du_texte : "gray" , 
      couleur_du_label : "gray" ,
      label : "Temps (en min)" ,
  
  })
  
  const [Liste_D_Ingredients, setListe_D_Ingredients] = useState([
      {
        marginTop: "1%",
        maxWidth: "40%",
        marginLeft: "5%",
        borderColor: "green",
        placeholder: "",
        couleur_du_texte: "gray",
        couleur_du_label: "",
        label: "",
      },
  ]);
  
  const [Liste_D_Instructions , setListe_D_Instructions] = useState([
  
      {
  
        marginTop : "1" ,
        maxWidth : "90%" ,
        marginLeft : "5%" , 
        borderColor : "green" ,
        placeholder : "" ,
        couleur_du_texte : "gray" , 
        couleur_du_label : "gray" ,
        label : "" ,
       
      
   
      } ,
  
  ])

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

  const estVideOuPasUnEntier = (val) => {
    return (
      val == null || // null ou undefined
      (typeof val === 'string' && val.trim() === '') || // chaine vide ou espace
      isNaN(val) || // pas un nombre
      !Number.isInteger(Number(val)) // pas un entier meme après conversion

    )
  }

  const Verificateur_De_Ma_Recette = () => {

    const erreurs = {}


    if (typeof nom_de_ma_recette === "string" && nom_de_ma_recette.trim() === "") { // je vérifie que ma variable n est pas vide ou remplit avec des espaces

         erreurs.nom_de_ma_recette = "nom_de_ma_recette"
        
    }

    if (typeof type_de_ma_recette === "string" && type_de_ma_recette.trim() === "") { // je vérifie que ma variable n est pas vide ou remplit avec des espaces

         erreurs.type_de_ma_recette = "type_de_ma_recette"
       
    }

    if (estVideOuPasUnEntier(temps_de_ma_recette)) { // je vérifie que ma variable n est pas vide ou remplit avec des espaces

         erreurs.temps_de_ma_recette = "temps_de_ma_recette"

    }

    if (ingredients_de_ma_recette.length === 0) { // je vérifie que mon tableau d ingrédient est vide
          
        erreurs.ingredients_de_ma_recette = "ingredients_de_ma_recette"

    }

    if (instructions_de_ma_recette.length === 0 ) { // je vérifie que mon tableau d instructions est vide
       
        erreurs.instructions_de_ma_recette = "instructions_de_ma_recette"
    }

    if ( typeof imageBase64 !== "string" ||  imageBase64.trim() === ""  ) {
        erreurs.imageBase64 = "imageBase64";
    }



    return erreurs

  }

  const Style_De_Base = useCallback( ()=> {

        setInputNomDeMaRecette({
      
          marginTop : "" ,
          maxWidth : "90%" ,
          marginLeft : "5%" , 
          borderColor : "gray" ,
          placeholder : "" ,
          couleur_du_texte : "gray" , 
          couleur_du_label : "gray" ,
          label : "Nom" ,
  
        })

        setInputTypeDeMaRecette({
      
           marginTop : "5%" ,
           maxWidth : "100%" ,
           marginLeft : "5%" , 
           borderColor : "gray" ,
           placeholder : "" ,
           couleur_du_texte : "gray" , 
           couleur_du_label : "gray" ,
           label : "Catégorie" , 
  
        })

        setInputTempsDePreparation({
      
           marginTop : "5%" ,
           maxWidth : "100%" ,
           marginLeft : "5%" , 
           borderColor : "gray" ,
           placeholder : "" ,
           couleur_du_texte : "gray" , 
           couleur_du_label : "gray" ,
           label : "Temps (en min)" , 
  
        })

        setTexteDesIngredients({
          texte : "Ingrédients" , 
          couleur : "gray" ,
        }) 


        setTexteDesEtapes({
          texte : "Etapes" , 
          couleur : "gray" ,
        })

        setTexteDeLImage({
          texte : "" ,
          couleur : "" ,
        })

  })

  const Afficheur_D_Erreur = useCallback( (erreurs)=>{
    
    Object.values(erreurs).forEach(mon_erreur => {
       
      if (mon_erreur === "nom_de_ma_recette") { 

        setInputNomDeMaRecette({
      
          marginTop : "" ,
          maxWidth : "90%" ,
          marginLeft : "5%" , 
          borderColor : "red" ,
          placeholder : "" ,
          couleur_du_texte : "gray" , 
          couleur_du_label : "red" ,
          label : "Donne Un Nom A Ta Recette" ,
  
        })

      }

      if (mon_erreur === "type_de_ma_recette") {

        setInputTypeDeMaRecette({
      
           marginTop : "5%" ,
           maxWidth : "100%" ,
           marginLeft : "5%" , 
           borderColor : "red" ,
           placeholder : "" ,
           couleur_du_texte : "gray" , 
           couleur_du_label : "red" ,
           label : "Donne Une Catégorie A Ta Recette" , 
  
        })

      }

      if (mon_erreur === "temps_de_ma_recette") {

        setInputTempsDePreparation({
      
           marginTop : "5%" ,
           maxWidth : "100%" ,
           marginLeft : "5%" , 
           borderColor : "red" ,
           placeholder : "" ,
           couleur_du_texte : "gray" , 
           couleur_du_label : "red" ,
           label : "Donne Un Temps A Ta Recette En Min" , 
  
        })

      }

      if (mon_erreur === "ingredients_de_ma_recette") {

        setTexteDesIngredients({
          texte : "Met Au Moins Un Ingrédient Dans Ta Recette" , 
          couleur : "red" ,
        }) 

      }
 
      if (mon_erreur === "instructions_de_ma_recette") {

        setTexteDesEtapes({
          texte : "Met Au Moins Une Etape Dans Ta Recette" , 
          couleur : "red" ,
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

  const CreerMaRecette = useCallback(() => {
    
    Style_De_Base() // ici j appelle un réactualiseur de style 
    const erreurs = Verificateur_De_Ma_Recette() // j appelle mon vérificateur de recette enfin qu il fasse la validation de mes données
    Afficheur_D_Erreur(erreurs) // ceci me permet d afficher mes erreurs sur chaque input
    if (Object.keys(erreurs).length === 0) {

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
    input_nom_de_ma_recette , 
    input_type_de_ma_recette ,
    input_temps_de_preparation ,
    Liste_D_Ingredients , 
    Liste_D_Instructions ,
    setListe_D_Ingredients ,
    setListe_D_Instructions ,
    texte_de_l_image ,
    texte_des_ingredients ,
    texte_des_etapes ,

  };
};
