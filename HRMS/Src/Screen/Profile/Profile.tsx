import React, { useState, useEffect } from 'react';
import {
 Image,
 SafeAreaView,
 View,
 ScrollView,
 Text,
 BackHandler
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {
 DATE,
 GENDER,
 MAIL,
 PHONE,
 STATUS,
 USERICON
} from '../../Constants/Icons';
import { setAdjustPan } from 'rn-android-keyboard-adjust';
import Styles from './Styles';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import { useAppSelector } from '../../store';

const Profile = () => {
 const [secure, setSecure] = useState(true);
 const navigation = useNavigation<any>();
 const userData = useAppSelector((state) => state.dataStore.user);

 useEffect(() => {
  setAdjustPan();
 }, []);
 const [name, setName] = useState('');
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
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Profile'} />

   <View
    style={{
     width: responsiveScreenWidth(92),
     backgroundColor: Colors.white,
     alignSelf: 'center',
     borderRadius: 12,
     height: responsiveScreenHeight(66),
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
      <View style={Styles.mainView}>
       <View
        style={[Styles.mainInnerView, { width: responsiveScreenWidth(73) }]}>
        <Image style={Styles.nameIcon} source={USERICON} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { width: responsiveScreenWidth(50) }]}>
         {userData?.data?.name}
        </Text>
       </View>
      </View>
     </View>
     <View>
      <View style={Styles.mainView}>
       <View style={Styles.emailView}>
        <Image style={Styles.languageIcon} source={MAIL} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { width: responsiveScreenWidth(67) }]}>
         {userData?.data?.email}
        </Text>
       </View>
      </View>
     </View>
     <View>
      <View style={Styles.mainView}>
       <View style={[Styles.mainInnerView, { marginLeft: 1 }]}>
        <Image style={Styles.iconStyle} source={PHONE} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { left: responsiveScreenWidth(0.5) }]}>
         +91-
         {userData?.userInfo?.mobile_no
          ? userData?.userInfo?.mobile_no
          : '..........'}
        </Text>
       </View>
      </View>
      <View style={Styles.mainView}>
       <View style={[Styles.mainInnerView, { marginLeft: '2%' }]}>
        <Image
         style={[Styles.iconStyle, { right: responsiveScreenWidth(0.5) }]}
         source={GENDER}
        />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { width: responsiveScreenWidth(26) }]}>
         {userData?.userInfo?.gender == '1'
          ? 'Male'
          : userData?.userInfo?.gender == '2'
          ? 'Female'
          : 'Gender'}
        </Text>
       </View>
      </View>
      <View style={Styles.mainView}>
       <View style={[Styles.mainInnerView, { marginLeft: moderateScale(-3) }]}>
        <Image style={Styles.iconStyle} source={STATUS} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { width: responsiveScreenWidth(22) }]}>
         {userData?.userInfo?.marital == 1
          ? 'Married'
          : userData?.userInfo?.marital == 2
          ? 'Unmarried'
          : 'Marital Status'}
        </Text>
       </View>
      </View>
      <View style={Styles.mainView}>
       <View
        style={[Styles.mainInnerView, { marginLeft: moderateScale(-0.8) }]}>
        <Image style={Styles.iconStyle} source={DATE} />
        <Text
         allowFontScaling={false}
         style={[Styles.textStyle, { width: responsiveScreenWidth(22) }]}>
         {userData?.userInfo?.date_of_birth}
        </Text>
       </View>
      </View>
     </View>
     <View style={{ height: responsiveScreenHeight(6) }} />
    </ScrollView>
   </View>
  </SafeAreaView>
 );
};

export default Profile;
