import { View, Text , ScrollView } from 'react-native'
import React , {useState , useCallback} from 'react'
import Mon_Header from '../../composantes/header'
import styles from './style';
import Mon_Input from '../../composantes/input';
import Mon_Bouton_Sans_Image from '../../composantes/bouton_sans_image';
import Ajout_Bouton_Photo from '../../composantes/bouton_d_ajout_photo';
import { Controlleur_Creation_Recette } from './controlleur';




const Creation_D_Une_Recette = ({navigation}) => {

  const titre_de_mon_header = "Recettes" ;

  const {

    nom_de_ma_recette ,
    setNomDeMaRecette ,
    type_de_ma_recette ,
    setTypeDeMaRecette , 
    temps_de_ma_recette ,
    setTempsDeMaRecette ,
    ingredients_de_ma_recette ,
    setIngredients_de_ma_recette ,
    instructions_de_ma_recette ,
    setInstructions_de_ma_recette ,
    message_du_serveur ,
    CreerMaRecette ,
    ws_createur_de_recette,
    setImageBase64,    // On récupère le setter de l'image

  } = Controlleur_Creation_Recette({navigation})

  const Ma_Liste_De_Type_De_Recette_Complete = [

      {"nom": "Entrées (ou Apéritifs)"} ,
      {"nom": "Plats Principaux"} ,
      {"nom": "Accompagnements"} ,
      {"nom": "Desserts"} ,
      {"nom": "Boissons"} ,
      {"nom": "Petits Déjeuners & Brunch"} ,
      {"nom": "Recettes du monde"} ,

  ] // ici je déclare mon tableau qui contient mes catégories de recette

  const [Suggestions, setSuggestions] = useState([]) //cette ligne va me permettre d avoir des suggestions
  const [Detecteur_De_Frappe, setDetecteurDeFrappe] = useState(false) // ceci me permet de savoir lorsque l utilisateur commence par taper quelque chose

  const input_nom_de_ma_recette = {

    marginTop : "" ,
    maxWidth : "90%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    couleur_du_texte : "gray" , 
    couleur_du_label : "gray" ,
    label : "Nom" ,

  }

  const input_type_de_ma_recette = {

    marginTop : "5%" ,
    maxWidth : "100%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    couleur_du_texte : "gray" , 
    couleur_du_label : "gray" ,
    label : "Catégorie" , 

  }

  const input_temps_de_preparation = {

    marginTop : "5%" ,
    maxWidth : "100%" ,
    marginLeft : "5%" , 
    borderColor : "green" ,
    placeholder : "" ,
    couleur_du_texte : "gray" , 
    couleur_du_label : "gray" ,
    label : "Temps (en min)" ,

  }

  const bouton_ajout_ingredient = {


    largeur : "10%" ,
    couleur : "green" , 
    couleur_du_texte : "white" ,
    texte : "+" ,

  }

  const bouton_ajout_d_etape = {


    largeur : "10%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "+" ,

  }

  const bouton_de_retrait_d_etape = {

    largeur : "10%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "-" ,

  }

  const bouton_d_enregistrement = {


    largeur : "90%" ,
    couleur : "green" ,
    couleur_du_texte : "white" ,
    texte : "Enregistrer" ,

  }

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

  const Ajoute_Une_Instruction = useCallback(() =>{

    setListe_D_Instructions((prev) => [
      ...prev,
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

    setInstructions_de_ma_recette((prev) => [

      ...prev , ""
    ])


  } , [])

 

  const  Retire_Une_Instruction = useCallback(() => {

     setListe_D_Instructions( (prev) => prev.slice(0,-1) )
     setInstructions_de_ma_recette( (prev) => prev.slice(0,-1) )


  } , [])


  const Ajoute_Un_Ingredient = useCallback(() => {
      setListe_D_Ingredients((prev) => [
        ...prev,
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
      setIngredients_de_ma_recette((prev) => [
        ...prev , ""
      ])
  }, []);

  const Retire_Un_Ingredient = useCallback(()=>{

    setListe_D_Ingredients((prev) => prev.slice(0,-1)) ;
    setIngredients_de_ma_recette((prev) => prev.slice(0,-1)) ;

  }, [])

  const filterSuggestions = (texte) => {
   
    setTypeDeMaRecette(texte) //  met a jour le champ pour la catégorie de recette

    if (texte.length > 0) {

      setDetecteurDeFrappe(true)

      const result = Ma_Liste_De_Type_De_Recette_Complete.filter((type_de_recette) => 

        type_de_recette.nom.toLowerCase().includes(texte.toLowerCase())

      )

      setSuggestions(result) // ici j affiche l


    } else {

      setDetecteurDeFrappe(false)
      setSuggestions([]);


    }

   

  }

  
  const choisirSuggestion = (nom) => {
    setTypeDeMaRecette(nom);
    setSuggestions([]);
    setDetecteurDeFrappe(false)

  };

  return (
    <View style = {styles.Ma_Page}>

      <Mon_Header titre_de_mon_header = {titre_de_mon_header} />

      <ScrollView>

        <View style = {styles.Toute_Ma_Page}>

            <Text>{message_du_serveur}</Text>

            <Mon_Input mon_input={input_nom_de_ma_recette} value={nom_de_ma_recette} onChangeText={setNomDeMaRecette} />

            <View style = {styles.Container_Alignement}>

              <View style = {styles.FirstElement}>

                <Mon_Input mon_input={input_type_de_ma_recette} value={type_de_ma_recette} onChangeText={filterSuggestions} suggestions={Detecteur_De_Frappe ? Suggestions.map(r => r.nom) : []} onSuggestionPress={choisirSuggestion} />
                <Mon_Input mon_input={input_temps_de_preparation} value={temps_de_ma_recette} onChangeText={setTempsDeMaRecette} />

              </View>

              <View>

                 <Ajout_Bouton_Photo onImageSelected={setImageBase64} />

              </View>

            </View>


            <Text style = {styles.Titre_Ingredient}>Ingrédients</Text>
             {Liste_D_Ingredients.map((mon_input_d_ingredient,index_input_ingredient)=>(

                <Mon_Input key = {index_input_ingredient} mon_input={mon_input_d_ingredient}  value={ingredients_de_ma_recette[index_input_ingredient]} onChangeText={(text)=>{
                  const copie = [...ingredients_de_ma_recette]
                  copie[index_input_ingredient] = text
                  setIngredients_de_ma_recette(copie)

                }} />

             ))}

            
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_de_retrait_d_etape}  onPress={Retire_Un_Ingredient} />
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_ajout_ingredient}  onPress={Ajoute_Un_Ingredient} />

             
            <Text style = {styles.Titre_Ingredient}>Etapes</Text>
          
            {Liste_D_Instructions.map((input_instruction,index_input_instruction)=>(

                  <Mon_Input  key = {index_input_instruction} mon_input={input_instruction}  value={instructions_de_ma_recette[index_input_instruction]} onChangeText={(text) =>{ 
                    const copie = [...instructions_de_ma_recette]
                    copie[index_input_instruction] = text
                    setInstructions_de_ma_recette(copie)
                  }} />
            
            ))}
          
            
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_de_retrait_d_etape}  onPress={Retire_Une_Instruction} />
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_ajout_d_etape}  onPress={Ajoute_Une_Instruction} />
          
            <Mon_Bouton_Sans_Image mon_bouton = {bouton_d_enregistrement} onPress={CreerMaRecette} />
           
            
        </View>

      </ScrollView>
      
      
      
 
    </View>
  )
}

export default Creation_D_Une_Recette