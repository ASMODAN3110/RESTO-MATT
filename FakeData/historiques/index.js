 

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



  const tableau_de_plat = {

    image_des_caracteristiques : [nom_de_la_commande , listes_des_plats , lieu_de_la_commande , horodatage_de_la_commande , note_du_client , nom_de_la_personne , prix_total_de_la_commande , statut_de_la_commande , temps_de_livraison ,  nom_du_livreur , itineaire_suivi_par_le_livreur , origine_de_la_commande , nombre_de_plat_dans_la_commande , heure_la_commande_est_passe , horodatage_de_confirmation_de_la_commande , horodatage_de_depart_du_restaurant , horodatage_a_l_arrivee_de_la_commande , duree_totale_de_la_livraison] ,
    titre_des_caracteristiques : ["Nom de la commande" , "Plats De La Commande" , "Lieu de la commande" , "Heure de commande" , "Note du client" , "Nom du client" , "Prix total" , "Statut de la commande" , "Temps de livraison" , "Nom du livreur" , "Itinéraire de livraison" , "Origine de la commande" , "Nombre de plats" , "Horodatage de la commande" , "Confirmation de la commande" , "Départ du plat du restaurant" ,  "Arrivée du plat" , "Durée de la livraison"] ,
    lien_de_ma_page : 'Details_D_une_Commande',

    mes_commandes : [

      {

        id: 1,
        image: require('../../assets/jpg/plat1.jpg'),
        nom_de_la_commande: 'Commande 1',
        nom_du_client: 'Aline',
        note: '⭐⭐⭐',
        statut: 'Livré',
        contenu_de_mes_popups: [ " Commande 1 " , " eru, koki, ndolé " , "Rue des Bougainvillées, Yaoundé" , "11 juin 2025, 12h30" , "3/5 - Plats bons mais livrés tièdes" , "Aline Mbarga" , "8 000 FCFA" , "Livré" , "40 minutes" , "Jean Essomba" , "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées" ,  "Chez Mama Ngono" , "3" , "11 juin 2025, 12h30" ,  "11 juin 2025, 12h33", "11 juin 2025, 13h00" , "11 juin 2025, 13h10" , "10 minutes"   ],
                   
      } ,

      {

        id: 2,
        image: require('../../assets/jpg/plat2.jpg'),
        nom_de_la_commande: 'Commande 2',
        nom_du_client: 'Aline',
        note: '⭐⭐⭐',
        statut: 'Livré',
        contenu_de_mes_popups: [ " Commande 1 " , " eru, koki, ndolé " , "Rue des Bougainvillées, Yaoundé" , "11 juin 2025, 12h30" , "3/5 - Plats bons mais livrés tièdes" , "Aline Mbarga" , "8 000 FCFA" , "Livré" , "40 minutes" , "Jean Essomba" , "Restaurant → Rond-point Nlongkak → Rue des Bougainvillées" ,  "Chez Mama Ngono" , "3" , "11 juin 2025, 12h30" ,  "11 juin 2025, 12h33", "11 juin 2025, 13h00" , "11 juin 2025, 13h10" , "10 minutes"   ],
            
      } ,

    ]

   } ; 

export default tableau_de_plat