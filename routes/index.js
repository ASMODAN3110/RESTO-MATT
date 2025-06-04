import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Barre_De_Navigation from '../ecrans/barre_de_navigation';

const Stack = createNativeStackNavigator();

const Routes = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Barre_De_Navigation" screenOptions={{headerShown:false}}>
          <Stack.Screen name="Barre_De_Navigation" component={Barre_De_Navigation} />
         
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};
   
export default Routes;
