import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import Login from '../Screen/Login/Login';

const Stack = createStackNavigator();
export default function StackRoutes() {
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false,
    gestureEnabled: false
   }}>
   <Stack.Screen name="Login" component={Login} />
  </Stack.Navigator>
 );
}
