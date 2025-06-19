 

  const duree_totale_de_la_livraison = require('../../assets/jpg/duree_totale_de_la_livraison.jpg') ;
  
  const horodatage_a_l_arrivee_de_la_commande = require('../../assets/jpg/horodatage_a_l_arrivee_de_la_commande.jpg') ;

  const horodatage_de_depart_du_restaurant = require('../../assets/jpg/horodatage_de_depart_du_restaurant.jpg') ;

  const horodatage_de_confirmation_de_la_commande = require('../../assets/jpg/horodatage_de_confirmation_de_la_commande.jpg') ;

  const horodatage_de_la_commande = require('../../assets/jpg/horodatage_de_la_commande.jpg') ;

  const nombre_de_plat_dans_la_commande = require('../../assets/jpg/nombre_de_plat_dans_la_commande.jpg') ;
  
  const origine_de_la_commande = require('../../assets/jpg/origine_de_la_commande.jpg') ;

  const itineaire_suivi_par_le_livreur = require('../../assets/jpg/itineaire_suivi_par_le_livreur.jpg') ;
  
  const nom_du_livreur = require('../../assets/jpg/nom_du_livreur.jpg') ;

  const temps_de_livraison =  require('../../assets/jpg/temps_de_livraison.jpg') ;

  const statut_de_la_commande = require('../../assets/jpg/statut_de_la_commande.jpg') ;

  const prix_total_de_la_commande = require('../../assets/jpg/prix_total_de_la_commande.jpg') ;

  const nom_de_la_personne = require('../../assets/jpg/nom_de_la_personne.jpg') ;

  const note_du_client = require('../../assets/jpg/note_du_client.jpg') ;

  const lieu_de_la_commande = require('../../assets/jpg/lieu_de_la_commande.jpg') ;
  
  const listes_des_plats = require('../../assets/jpg/listes_des_plats.jpg') ;

  const nom_de_la_commande = require('../../assets/jpg/nom_de_la_commande.jpg') ;

  const heure_la_commande_est_passe = require('../../assets/jpg/heure_la_commande_est_passe.jpg') ;



  const tableau_de_plat = [

      {
        id: 1,
        image: require('../../assets/jpg/plat1.jpg'),
        nom_de_la_commande: 'Commande 1',
        nom_du_client: 'Aline',
        note: '⭐⭐⭐',
        statut: 'Livré',
        lien_de_ma_page : 'Details_D_une_Commande',
        details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]



        
       
      },

      {
        id: 2,
        image: require('../../assets/jpg/plat2.jpg'),
        nom_de_la_commande: 'Commande 2',
        nom_du_client: 'Samuel',
        note: '⭐⭐⭐⭐',
        statut: 'Annulé',
        lien_de_ma_page : 'Details_D_une_Commande',
        details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 3,
        image: require('../../assets/jpg/plat3.jpg'),
        nom_de_la_commande: 'Commande 3',
        nom_du_client: 'Francis',
        note: '⭐⭐⭐⭐⭐',
        statut: 'Livré',
        lien_de_ma_page : 'Details_D_une_Commande',
         details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 4,
        image: require('../../assets/jpg/plat4.jpg'),
        nom_de_la_commande: 'Commande 4',
        nom_du_client: 'Nadine',
        note: '⭐',
        statut: 'Annulé',
        lien_de_ma_page : 'Details_D_une_Commande',
        details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 5,
        image: require('../../assets/jpg/plat5.jpg'),
        nom_de_la_commande: 'Commande 5',
        nom_du_client: 'Claude',
        note: '⭐⭐',
        statut: 'Livré',
        lien_de_ma_page : 'Details_D_une_Commande',
        details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 6,
        image: require('../../assets/jpg/plat6.jpg'),
        nom_de_la_commande: 'Commande 6',
        nom_du_client: 'Murielle',
        note: '⭐⭐⭐⭐⭐',
        statut: 'Annulé',
        lien_de_ma_page : 'Details_D_une_Commande',
         details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 7,
        image: require('../../assets/jpg/plat7.jpg'),
        nom_de_la_commande: 'Commande 7',
        nom_du_client: 'Boris',
        note: '⭐',
        statut: 'Livré',
        lien_de_ma_page : 'Details_D_une_Commande',
        details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 8,
        image: require('../../assets/jpg/plat8.jpg'),
        nom_de_la_commande: 'Commande 8',
        nom_du_client: 'Lydie',
        note: '⭐⭐',
        statut: 'Annulé',
        lien_de_ma_page : 'Details_D_une_Commande',
         details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 9,
        image: require('../../assets/jpg/plat9.jpg'),
        nom_de_la_commande: 'Commande 9',
        nom_du_client: 'Eric',
        note: '⭐⭐⭐',
        statut: 'Livré',
        lien_de_ma_page : 'Details_D_une_Commande',
         details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
      },

      {
        id: 10,
        image: require('../../assets/jpg/plat10.jpg'),
        nom_de_la_commande: 'Commande 10',
        nom_du_client: 'Christelle',
        note: '⭐⭐⭐',
        statut: 'Annulé',
        lien_de_ma_page : 'Details_D_une_Commande',
        details: [
            {
              nom: "Nom de la commande",
              image:  nom_de_la_commande ,
              contenu_du_pop: "Commande 1" ,
             
            },
            {
              nom: "Plats De La Commande",
              image: listes_des_plats ,
              contenu_du_pop: "eru, koki, ndolé"
            },
            {
              nom: "Lieu de la commande",
              image: lieu_de_la_commande ,
              contenu_du_pop: "Rue des Bougainvillées, Yaoundé"
            },
            {
              nom: "Heure de commande",
              image: horodatage_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Note du client",
              image: note_du_client ,
              contenu_du_pop: "3/5 - Plats bons mais livrés tièdes"
            },
            {
              nom: "Nom du client",
              image: nom_de_la_personne ,
              contenu_du_pop: "Aline Mbarga"
            },
            {
              nom: "Prix total",
              image: prix_total_de_la_commande ,
              contenu_du_pop: "8 000 FCFA"
            },
            {
              nom: "Statut de la commande",
              image: statut_de_la_commande ,
              contenu_du_pop: "Livré"
            },
            {
              nom: "Temps de livraison",
              image: temps_de_livraison ,
              contenu_du_pop: "40 minutes"
            },
            {
              nom: "Nom du livreur",
              image: nom_du_livreur ,
              contenu_du_pop: "Jean Essomba"
            },
            {
              nom: "Itinéraire de livraison",
              image: itineaire_suivi_par_le_livreur ,
              contenu_du_pop: "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées"
            },
            {
              nom: "Origine de la commande",
              image: origine_de_la_commande ,
              contenu_du_pop: "Chez Mama Ngono"
            },
            {
              nom: "Nombre de plats",
              image: nombre_de_plat_dans_la_commande ,
              contenu_du_pop: "3"
            },
            {
              nom: "Horodatage de la commande",
              image: heure_la_commande_est_passe ,
              contenu_du_pop: "11 juin 2025, 12h30"
            },
            {
              nom: "Confirmation de la commande",
              image:  horodatage_de_confirmation_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 12h33"
            },
            {
              nom: "Départ du plat du restaurant",
              image: horodatage_de_depart_du_restaurant ,
              contenu_du_pop: "11 juin 2025, 13h00"
            },
            {
              nom: "Arrivée du plat",
              image: horodatage_a_l_arrivee_de_la_commande ,
              contenu_du_pop: "11 juin 2025, 13h10"
            },
            {
              nom: "Durée de la livraison",
              image: duree_totale_de_la_livraison ,
              contenu_du_pop: "10 minutes"
            }
        ]
        
      }

  ] ; 

export default tableau_de_plat