
import React , {useState , useEffect , useCallback , useRef} from 'react'
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur'



export const Recupere_Les_Noms_Des_Restaurants = () => {


       const [Mon_Texte_Saisi,Set_Mon_Texte_Saisi] = useState('') // ceci va me permettre de pouvoir controller le texte que j ai saisi dans mon input
       const [Message_Du_Serveur,Set_Message_Du_Serveur] = useState('') // ceci va me permettre de pouvoir gérer le texte que mon serveur affichera
       const [Tableau_De_Restaurant,Set_Tableau_De_Restaurant] = useState([]) // ceci me permet d enregistrer les différents restaurants qu il y a dans ma base de donnée

       const {
           
               mon_addresse_ip ,
               mon_numero_de_port ,
           
        } = addresse_du_serveur()
       // maintenant ici déclaration de mon websocket

      const ws_recherche_des_restaurants = useRef(null) // je donne la valeur null a mon websocket au départ 

       useEffect(() =>{


        ws_recherche_des_restaurants.current = new WebSocket("ws://"+mon_addresse_ip+":"+mon_numero_de_port+"/recherche_des_restaurants/recherche") // ici je créais mon websocket qui sera chargé d envoyer l information que je veux récupérer mes données dans le tableau
        
        ws_recherche_des_restaurants.current.onopen = () => {

            // ouverture de mon websocket

        }

        ws_recherche_des_restaurants.current.onmessage = (event) => {

            // c est ici que je vais récupérer les données

            try {

                const data = JSON.parse(event.data)

                if ( data.status === "success" && data.action === "rien") {

                   Set_Tableau_De_Restaurant(data.Tableau_de_restaurant) // ici j actualise mon tableau
                }


            } catch {

               // il y a eu erreur dans ce cas si
            }

        }

        ws_recherche_des_restaurants.current.onerror = (e) => {

            // ici l affichage d une erreur lorsqu elle se produit

        }

        ws_recherche_des_restaurants.current.onclose = () => {

            // lorsque mon socket est entrain de se fermer etant donner qu il a une durée limitée

        }


        return ()=> {

            ws_recherche_des_restaurants.current?.close() // dès qu on a fini d utiliser le socket alors je le ferme mais avant de le fermer je vérifie qu il existe

        }


       } , [Mon_Texte_Saisi])


        const Envoi_Du_Texte_Saisi = useCallback(()=>{

            if (ws_recherche_des_restaurants.current?.readyState === WebSocket.OPEN) {


                const Mon_Tableau_D_Envoi = {

                  "type" : "recherche_de_restaurant" , 
                  "Texte_Saisi" : Mon_Texte_Saisi , 


                }

                ws_recherche_des_restaurants.current.send(JSON.stringify(Mon_Tableau_D_Envoi)) // J envoie mon tableau au niveau du backend


            } // ici j envoie mon texte saisi 

        })

        return {

            Mon_Texte_Saisi , // ceci représente mon texte qui est entrain d etre saisi
            Set_Mon_Texte_Saisi , // ceci représente la fonction qui permettra a mon texte d etre saisi
            Message_Du_Serveur , // ceci contient le message que mon serveur affichera
            Set_Message_Du_Serveur ,  // ceci représente la fonction qui me permettra de modifier la valeur du texte du serveur
            Tableau_De_Restaurant , // ceci représente mon tableau de restaurant qu il y a dans MATT  , ce tableau sera modifier en interne
            Set_Tableau_De_Restaurant , // ceci me permet de modifier la valeur de ma liste de restaurant
            Envoi_Du_Texte_Saisi , // ceci est une fonction qui me permet d envoyer le texte

        } // je renvoie mes informations au niveau de l interface

}
