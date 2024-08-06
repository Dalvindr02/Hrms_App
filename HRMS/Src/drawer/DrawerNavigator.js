import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawer from './CustomDrawer';
import BottomRoutes from '../Routes/BottomRoutes';

const Drawer = createDrawerNavigator();
const DrawerNavigator = () => {
 return (
  // <NavigationContainer>
  <Drawer.Navigator
   screenOptions={{
    headerShown: false
   }}
   drawerContent={(props) => <CustomDrawer {...props} />}>
   <Drawer.Screen
    name="BottomRoutes"
    component={BottomRoutes}
    options={{ headerShown: false }}
   />
  </Drawer.Navigator>
  // </NavigationContainer>
 );
};

export default DrawerNavigator;
