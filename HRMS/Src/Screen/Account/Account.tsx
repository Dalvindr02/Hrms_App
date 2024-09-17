import React, { useState, useEffect } from 'react';
import {
 Image,
 SafeAreaView,
 View,
 TouchableOpacity,
 ScrollView,
 Text,
 DeviceEventEmitter,
 BackHandler
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {
 HELP_ICON,
 LANGUAGE,
 POLICY_ICON,
 USERICON
} from '../../Constants/Icons';
import { setAdjustPan } from 'rn-android-keyboard-adjust';
import Styles from './Styles';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Feather from 'react-native-vector-icons/Feather';
import { userLogout } from '../../Modules/userLogout';
import { useSelector, useDispatch } from 'react-redux';
import { showToast } from '../../Component/ShowMessages';
import Loader from '../../Component/Loader';
import { useAppSelector } from '../../store';

const Account = () => {
 const [secure, setSecure] = useState(true);
 const navigation = useNavigation<any>();
 const dispatch = useDispatch();
 const { loading } = useSelector((state: any) => state.userLogout);
 const userData = useAppSelector((state) => state.dataStore.user);
 useFocusEffect(
  React.useCallback(() => {
   const onBackPress = () => {
    navigation.goBack();
    // Return true to stop default back navigaton
    // Return false to keep default back navigaton
    return true;
   };

   // Add Event Listener for hardwareBackPress
   BackHandler.addEventListener('hardwareBackPress', onBackPress);

   return () => {
    // Once the Screen gets blur Remove Event Listener
    BackHandler.removeEventListener('hardwareBackPress', onBackPress);
   };
  }, [])
 );
 useEffect(() => {
  setAdjustPan();
 }, []);

 const logOut = () => {
  dispatch<any>(userLogout()).then(
   async (response: { payload: { status: boolean; message: string } }) => {
    if (response.payload?.status == true) {
     showToast('Logout successfully');
     await AsyncStorage.clear();
     DeviceEventEmitter.emit('logOut', {
      Signal: true
     });
     navigation.navigate('Login');
    } else if (response?.payload?.status == false) {
     await AsyncStorage.clear();
     DeviceEventEmitter.emit('logOut', {
      Signal: true
     });
     navigation.navigate('Login');
    } else {
     showToast(
      response?.payload?.message
       ? response?.payload?.message
       : 'Network error ,please try again later'
     );
    }
   }
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Account'} />
   {loading == true ? (
    <Loader
     loaderColor={{ backgroundColor: Colors.darkOverlayColor2 }}
     size={50}
    />
   ) : null}
   <View
    style={{
     width: responsiveScreenWidth(92),
     backgroundColor: Colors.white,
     height: responsiveScreenHeight(66),
     alignSelf: 'center',
     borderRadius: 12,
     marginTop: '3%'
    }}>
    <ScrollView showsVerticalScrollIndicator={false}>
     <View style={Styles.profileView}>
      {userData?.userInfo?.photo == '' || userData?.userInfo?.photo == null ? (
       <Icon name="user" size={65} color={Colors.black} />
      ) : (
       <Image
        style={Styles.userView}
        //@ts-ignore
        source={{ uri: userData?.userInfo?.photo }}
       />
      )}
     </View>

     <View style={{ marginTop: '5%' }}>
      <Text allowFontScaling={false} style={Styles.nameText}>
       {userData?.data?.name}
      </Text>
      <Text allowFontScaling={false} style={Styles.downText}>
       {userData?.userInfo?.position}
      </Text>
     </View>
     <View style={{ marginTop: '12%' }}>
      <Text allowFontScaling={false} style={Styles.headingText}>
       Personal Info
      </Text>
      <TouchableOpacity
       onPress={() => navigation.navigate('Profile')}
       style={Styles.mainView}>
       <View style={Styles.mainInnerView}>
        <Image style={Styles.iconStyle} source={USERICON} />
        <Text allowFontScaling={false} style={Styles.textStyle}>
         View Profile
        </Text>
       </View>

       <Feather name="chevron-right" size={23} color={Colors.black} />
      </TouchableOpacity>
     </View>
     <View style={{ marginTop: '6%' }}>
      <Text allowFontScaling={false} style={Styles.headingText}>
       General
      </Text>
      <TouchableOpacity style={Styles.mainView}>
       <View style={Styles.mainInnerView}>
        <Image style={Styles.languageIcon} source={LANGUAGE} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { right: moderateScale(5) }]}>
         Language
        </Text>
       </View>
       <Feather name="chevron-right" size={23} color={Colors.black} />
      </TouchableOpacity>
     </View>
     <View style={{ marginTop: '6%' }}>
      <Text allowFontScaling={false} style={Styles.headingText}>
       About
      </Text>
      <View style={Styles.mainView}>
       <View style={[Styles.mainInnerView, { marginLeft: '2%' }]}>
        <Image style={Styles.iconStyle} source={POLICY_ICON} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { left: responsiveScreenWidth(3) }]}>
         Legal & Policies
        </Text>
       </View>
       <Feather name="chevron-right" size={23} color={Colors.black} />
      </View>
      <View style={Styles.mainView}>
       <View style={[Styles.mainInnerView, { marginLeft: '2%' }]}>
        <Image style={Styles.iconStyle} source={HELP_ICON} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { left: responsiveScreenWidth(3) }]}>
         Help & Support
        </Text>
       </View>
       <Feather name="chevron-right" size={23} color={Colors.black} />
      </View>
     </View>
     <TouchableOpacity onPress={() => logOut()} style={Styles.btnStyle}>
      <Text allowFontScaling={false} style={Styles.btnText}>
       Logout
      </Text>
     </TouchableOpacity>
     <View style={{ height: responsiveScreenHeight(10) }} />
    </ScrollView>
   </View>
  </SafeAreaView>
 );
};

export default Account;
