
import React , {useState , useRef , useEffect , useCallback} from 'react'
import { addresse_du_serveur } from '../../composantes/addresse_du_serveur'

export const controlleur = ({navigation}) => {

    const {
    
        mon_addresse_ip ,
        mon_numero_de_port ,
    
    } = addresse_du_serveur()
    

    const [Le_Message_Du_Serveur,set_Le_Message_Du_Serveur] = useState('')

    ws_enregistre_mes_donnees = useRef(null)

    useEffect( ()=> {

        ws_enregistre_mes_donnees.current = new WebSocket("ws://"+mon_addresse_ip+":"+mon_numero_de_port+"/BD/creation_de_donnee")

        ws_enregistre_mes_donnees.current.onopen = () => {

            // ouverture de mon de websocket
        }

        ws_enregistre_mes_donnees.current.onmessage = (event) => {

            try {

                const data = JSON.parse(event.data)

                if ( data.status === "success") {

                    set_Le_Message_Du_Serveur(data.message)
                }


            } catch {

                set_Le_Message_Du_Serveur("Erreur D envoi")
            }

        }

        ws_enregistre_mes_donnees.current.onerror = (e) => {

               set_Le_Message_Du_Serveur("Erreur D envoi")

        }

        ws_enregistre_mes_donnees.current.onclose = () => {

            set_Le_Message_Du_Serveur("votre connexion à été interrompu") //si le websocket se ferme

        }

        return () => {

            ws_enregistre_mes_donnees.current?.close() // fermeture de mon websocket quand tout est terminé
        }

    },[navigation])

    const enregistrer = useCallback(()=>{

        if (ws_enregistre_mes_donnees.current?.readyState === WebSocket.OPEN) {
           
            const mes_donnees = {

                "type" : "enregistrement" , // j enregistre le type d action qu il doit mener


            }

            ws_enregistre_mes_donnees.current.send(JSON.stringify(mes_donnees)) // j envoie les donnees au niveau de mon backend

        }
    
    
    })

    return {

        Le_Message_Du_Serveur ,
        set_Le_Message_Du_Serveur , 
        enregistrer ,
    }


}

