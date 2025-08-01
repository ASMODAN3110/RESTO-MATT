
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Import des icônes Ionicons
import Dashboard from '../dashboard';
import Commandes_Du_Jour from '../commandes_du_jour';
import Menu from '../gestion_des_plats';
import Statistiques from '../statistiques';
import Page_De_Navigation from '../page_de_navigation';
import Parametres from '../parametre';










const Barre_De_Navigation = () => {

  
// Création du navigateur
const Tab = createBottomTabNavigator();

  return (
  
    
    <Tab.Navigator

      initialRouteName="Dashboard"
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#3a7d44', // Couleur de l'icône active
        tabBarInactiveTintColor: 'gray',  // Couleur des icônes inactives
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          // Adaptation des icônes selon le nom de la route
          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Commandes_Du_Jour') {
            iconName = focused ? 'list' : 'list-outline'; // Icône pour les commandes
          } else if (route.name === 'Menu') {
            iconName = focused ? 'restaurant' : 'restaurant-outline'; // Icône pour le menu
          } else if (route.name === 'Statistiques') {
            iconName = focused ? 'stats-chart' : 'stats-chart-outline'; // Icône pour les stats
          } else if (route.name === 'Plus'){
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerShown: false,
      })}
    >
        <Tab.Screen
          name="Dashboard"
          component={Dashboard}
          options={{
             tabBarLabel: 'Accueil' 
           }}

        />
        <Tab.Screen
          name="Commandes_Du_Jour"
          component={Commandes_Du_Jour}
          options={{ tabBarLabel: 'Commande' }}
        />

        <Tab.Screen
          name="Plus"
          component={Page_De_Navigation}
          options={{ tabBarLabel: 'Plus' }}
        />

        <Tab.Screen
          name="Menu"
          component={Menu}
          options={{ tabBarLabel: 'Menu' }}
        />

        <Tab.Screen
          name="Statistiques"
          component={Statistiques}
          options={{ tabBarLabel: 'Stats' }}
        />

        
      </Tab.Navigator>
    
  
  )
}

export default Barre_De_Navigation