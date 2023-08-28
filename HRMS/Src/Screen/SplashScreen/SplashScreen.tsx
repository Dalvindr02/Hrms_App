import React from 'react';
import { SafeAreaView, ImageBackground, Platform } from 'react-native';
import { SPLASH } from '../../Constants/Icons';

const SplashScreen = (props: any) => (
 <SafeAreaView
  style={{
   flex: 1,
   justifyContent: 'center'
   //    alignItems: 'center'
  }}>
  <ImageBackground
   resizeMode="cover"
   style={{ flex: 1, bottom: Platform.OS == 'android' ? 5 : 0 }}
   source={SPLASH}
  />
 </SafeAreaView>
);
export default SplashScreen;
