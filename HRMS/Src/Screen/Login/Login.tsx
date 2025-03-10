import {
 CommonActions,
 useFocusEffect,
 useNavigation
} from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
 Alert,
 Image,
 SafeAreaView,
 Text,
 TextInput,
 TouchableOpacity,
 View,
 BackHandler,
 ImageBackground,
 ActivityIndicator,
 DeviceEventEmitter
} from 'react-native';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import { LOGO } from '../../Constants/Icons';
import Styles from './Styles';
import messaging from '@react-native-firebase/messaging';
import { userLogin } from '../../Modules/userLogin';
import { useSelector, useDispatch } from 'react-redux';
import { showToast } from '../../Component/ShowMessages';
import { saveLoginData } from '../../Modules/dataStore';
import Icon from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '../../Component/Loader';
import { handleResponse } from '../../Constants/ApiResponse';

const Login = () => {
 const navigation = useNavigation<any>();
 const [mail, setMail] = useState('');
 const [password, setPassword] = useState('');
 const dispatch = useDispatch();
 const [secure, setSecure] = useState(true);
 const [loader, setLoader] = useState(true);
 const [userId, SetuserId] = useState('');
 const { loading } = useSelector((state: any) => state.userLogin);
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
 const resetLogin = () => {
  DeviceEventEmitter.addListener('logOut', (event: any) => {
   if (event) {
    console.warn('emitter', event);
    navigation.dispatch(
     CommonActions.reset({
      index: 0,
      routes: [{ name: 'Login' }]
     })
    );
   } else {
   }
  });
 };
 const handleLogin = async () => {
  let emailOrPhone = mail.trim().replace(/ /g, ''); // Remove leading/trailing spaces

  // Check if the cleaned value is a valid email
  const isEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/.test(
   emailOrPhone
  );
  console.warn('check mail or number', isEmail, emailOrPhone);

  if (isEmail) {
   loginFunction(); // Call loginUser function
   console.warn('is email');
  } else {
   showToast('Invalid email');
   // Display an error message or handle invalid input as needed
  }
 };

 const loginFunction = async () => {
  const data = { email: mail, password: password };

  try {
   const response = await dispatch<any>(userLogin(data));
   const { status, message } = response.payload?.data || {};
   console.log('login api data 123', response?.payload);
   // Call handleResponse and pass necessary arguments
   handleResponse(
    status, // API response status (true/false)
    message, // API response message
    response.payload?.data, // API response data
    navigation, // Navigation object for screen navigation
    'DrawerNavigator', // Target screen to navigate to upon success
    saveData // Function to save user data
   );
  } catch (error) {
   showToast('Network error, please try again later');
  }
 };

 const saveData = async (data: any) => {
  console.warn('data 123', data?.data?.id);
  dispatch(saveLoginData(data));
  await AsyncStorage.setItem('userId', data?.data?.id.toString());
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
  resetLogin();
  getFCMToken();
  (async () => {
   const userId: any = await AsyncStorage.getItem('userId');
   SetuserId(userId);
   setLoader(false);
   if (userId !== '' && userId !== null) {
    navigation.navigate('DrawerNavigator');
   }
  })();
 }, []);
 if (loader) {
  return (
   <View style={Styles.loaderStyle}>
    <Loader size={50} />
   </View>
  );
 }
 if (!userId) {
  return (
   <SafeAreaView style={Styles.container}>
    <ImageBackground
     style={{ flex: 1, marginTop: '-2%' }}
     source={require('../../Images/background.png')}>
     <View style={Styles.topView} />
     <Image source={LOGO} style={Styles.logoStyle} />
     <View style={Styles.inputViewStyle}>
      <TextInput
       onChangeText={(text) => setMail(text)}
       placeholder="Enter Your mail"
       placeholderTextColor={Colors.black}
       allowFontScaling={false}
       style={[Styles.inputStyle]}
      />

      <View style={Styles.inputView}>
       <TextInput
        onChangeText={(text) => setPassword(text)}
        placeholder="Password"
        placeholderTextColor={Colors.black}
        secureTextEntry={secure == false ? false : true}
        allowFontScaling={false}
        style={[Styles.inputStyle, { borderWidth: 0, width: '85%', right: 5 }]}
       />

       <Icon
        name={secure == true ? 'eye-slash' : 'eye'}
        size={18}
        color={Colors.black}
        onPress={() => setSecure(!secure)}
        style={{ right: moderateScale(12), backgroundColor: Colors.white }}
       />
      </View>
     </View>
     <View style={{ height: moderateScale(85) }} />
     <TouchableOpacity
      disabled={
       mail?.length == 0 || password?.length == 0 || loading == true
        ? true
        : false
      }
      onPress={() => handleLogin()}
      activeOpacity={0.5}
      style={[
       Styles.btnStyle,
       {
        backgroundColor:
         mail?.length == 0 || password?.length == 0
          ? Colors.white
          : Colors.black
       }
      ]}>
      {loading == true ? (
       <ActivityIndicator size={25} color={Colors.darkOrange} />
      ) : (
       <Text
        allowFontScaling={false}
        style={[
         Styles.btnText,
         {
          color:
           mail?.length == 0 || password?.length == 0
            ? Colors.black
            : Colors.white
         }
        ]}>
        Login
       </Text>
      )}
     </TouchableOpacity>
     <View style={{ height: '27%' }} />
    </ImageBackground>
   </SafeAreaView>
  );
 }
};
export default Login;
function handleLoginResponse(status: any, message: any, data: any) {
 throw new Error('Function not implemented.');
}
