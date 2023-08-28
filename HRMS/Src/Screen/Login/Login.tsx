import { useFocusEffect, useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
 Alert,
 Image,
 SafeAreaView,
 Text,
 TextInput,
 TouchableOpacity,
 View,
 BackHandler
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import { LOGO } from '../../Constants/Icons';
import Styles from './Styles';
import messaging from '@react-native-firebase/messaging';

const Login = () => {
 const navigation = useNavigation<any>();
 const [focused, setFocused] = useState(false);
 const [mailfocused, setmailfocused] = useState(false);

 const getFCMToken = async () => {
  try {
   // Wait for registration to complete before getting the initial FCM token

   const token = await messaging().getToken();
   console.log('FCM token:', token);
   //  setDeviceToken(token);
  } catch (e) {
   console.log(e);
  }
 };

 useFocusEffect(
  React.useCallback(() => {
   const onBackPress = () => {
    BackHandler.exitApp();
    return true; // Return true to indicate that the event has been handled
   };

   BackHandler.addEventListener('hardwareBackPress', onBackPress);
   return () =>
    BackHandler.removeEventListener('hardwareBackPress', onBackPress);
  }, [])
 );

 useEffect(() => {
  getFCMToken();
 }, []);

 return (
  <SafeAreaView style={Styles.container}>
   <View style={Styles.topView}>
    <Feather
     name="chevron-left"
     size={40}
     color={Colors.black}
     //  onPress={() => navigation.goBack()}
    />
   </View>
   <Image source={LOGO} style={Styles.logoStyle} />
   <View style={Styles.inputViewStyle}>
    <TextInput
     onFocus={() => setmailfocused(true)}
     onBlur={() => setmailfocused(false)}
     placeholder="Enter Your mail"
     placeholderTextColor={Colors.black}
     allowFontScaling={false}
     style={[Styles.inputStyle, mailfocused && Styles.focusInputStyle]}
    />
    <TextInput
     onFocus={() => setFocused(true)}
     onBlur={() => setFocused(false)}
     placeholder="Password"
     placeholderTextColor={Colors.black}
     allowFontScaling={false}
     style={[
      Styles.inputStyle,
      { marginTop: '7%' },
      focused && Styles.focusInputStyle,
      { marginTop: '7%' }
     ]}
    />
   </View>
   <View style={{ height: moderateScale(85) }} />
   <TouchableOpacity
    onPress={() => navigation.navigate('MainTab')}
    activeOpacity={0.5}
    style={Styles.btnStyle}>
    <Text allowFontScaling={false} style={Styles.btnText}>
     Login
    </Text>
   </TouchableOpacity>
   <View style={{ height: '27%' }} />
  </SafeAreaView>
 );
};
export default Login;
