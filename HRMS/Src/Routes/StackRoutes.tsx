import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import Login from '../Screen/Login/Login';
import BottomRoutes from './BottomRoutes';
import DrawerNavigator from '../drawer/DrawerNavigator';
const Stack = createStackNavigator();
export default function StackRoutes() {
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false,
    gestureEnabled: false
   }}>
   <Stack.Screen name="Login" component={Login} />
   <Stack.Screen name="DrawerNavigator" component={DrawerNavigator} />
  </Stack.Navigator>
 );
}
