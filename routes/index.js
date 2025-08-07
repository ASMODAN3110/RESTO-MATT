import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Barre_De_Navigation from '../ecrans/barre_de_navigation';
import Historiques from '../ecrans/historiques';
import Gestion_De_Mood from '../ecrans/gestion_des_moods';
import Creation_De_Mood from '../ecrans/creation_de_mood';
import Messagerie from '../ecrans/messagerie';
import Gestion_Des_Recettes from '../ecrans/gestion_des_recettes';
import Creation_D_Un_Plat from '../ecrans/creation_d_un_plat';
import Creation_D_Une_Recette from '../ecrans/creation_d_une_recette';
import Details_D_une_Commande from '../ecrans/details_d_une_commande';
import Ma_Conversation from '../ecrans/ma_conversation';
import Page_De_Connexion from '../ecrans/page_de_connexion';
import Parametres from '../ecrans/parametre';
import Page_De_Creation_Des_Donnees from '../ecrans/page_de_creation_des_donnees';
import Affiche_Une_Commande from '../ecrans/details_d_une_commande_journaliere';

const Stack = createNativeStackNavigator();

const Routes = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Page_De_Connexion" screenOptions={{headerShown:false}}>
          <Stack.Screen name="Page_De_Connexion" component={Page_De_Connexion} />
          <Stack.Screen name="Barre_De_Navigation" component={Barre_De_Navigation} />
          <Stack.Screen name="Historiques" component={Historiques} />
          <Stack.Screen name="Gestion_De_Mood" component={Gestion_De_Mood} />
          <Stack.Screen name="Creation_De_Mood" component={Creation_De_Mood} />
          <Stack.Screen name="Messagerie" component={Messagerie} />
          <Stack.Screen name="Gestion_Des_Recettes" component={Gestion_Des_Recettes} />
          <Stack.Screen name="Creation_D_Un_Plat" component={Creation_D_Un_Plat} />
          <Stack.Screen name="Creation_D_Une_Recette" component={Creation_D_Une_Recette} />
          <Stack.Screen name="Details_D_une_Commande" component={Details_D_une_Commande}  options={{ headerShown: true }} />
          <Stack.Screen name="Ma_Conversation" component={Ma_Conversation}  options={{ headerShown: true }} />
          <Stack.Screen name="Parametres" component={Parametres} />
          <Stack.Screen name="AfficheUneCommande" component={Affiche_Une_Commande}  options={{ headerShown: true }}/>
 
         
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};
   
export default Routes;
