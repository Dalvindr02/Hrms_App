import {
 View,
 Text,
 SafeAreaView,
 DeviceEventEmitter,
 TouchableOpacity,
 Image
} from 'react-native';
import React, { useEffect, useState } from 'react';
import CommonCard from './CommonCard';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../Constants/Colors';
import {
 ATTENDANCE,
 HOME_ICON,
 HOMETAB,
 JOBPOSITION,
 LEAVE_ICON,
 PIPELINE,
 USERICON
} from '../Constants/Icons';
import FontFamily from '../Constants/FontFamily';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppSelector } from '../store';
const CustomDrawer = ({ navigation }) => {
 const userData = useAppSelector((state) => state.dataStore?.user);
 //  const userData = useAppSelector((state) => state.dataStore.user);
 const logOut = async () => {
  await AsyncStorage.clear();
  DeviceEventEmitter.emit('logOut', {
   Signal: true
  });
  navigation.navigate('Login');
 };
 const [selectedTab, setSelectedTab] = useState('Home');

 const handleTabPress = (tab) => {
  setSelectedTab(tab);
 };
 const listenBack = () => {
  DeviceEventEmitter.addListener('back', (event) => {
   if (event) {
    console.warn('emitter', event);
    setSelectedTab('Home');
   } else {
   }
  });
 };
 useEffect(() => {
  listenBack();
 }, []);
 return (
  <SafeAreaView style={{ flex: 1 }}>
   <View style={{ backgroundColor: 'white', flex: 1 }}>
    <View
     style={{
      width: moderateScale(60),
      height: moderateScale(60),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.white,
      alignSelf: 'flex-start',
      marginTop: '10%',
      marginLeft: '9%',
      borderRadius: 100,
      borderColor: Colors.darkPurple
     }}>
     {userData?.userInfo?.photo == '' || userData?.userInfo?.photo == null ? (
      <TouchableOpacity onPress={() => navigation.navigate('ViewProfile')}>
       <Image
        style={{
         width: moderateScale(70),
         height: moderateScale(70),
         borderRadius: 70
        }}
        source={USERICON}
       />
      </TouchableOpacity>
     ) : (
      <TouchableOpacity onPress={() => navigation.navigate('ViewProfile')}>
       <Image
        style={{
         width: moderateScale(70),
         height: moderateScale(70),
         borderRadius: 70
        }}
        source={{ uri: userData?.userInfo?.photo }}
       />
      </TouchableOpacity>
     )}
    </View>
    <View style={{ alignSelf: 'flex-start', marginLeft: '11%' }}>
     <Text
      allowFontScaling={false}
      style={{
       color: Colors.black,
       fontSize: 22,
       fontFamily: FontFamily.medium,
       textAlign: 'center',
       marginTop: '5%'
      }}>
      {userData?.data?.name ? userData?.data?.name : '--------'}
     </Text>
     <Text
      allowFontScaling={false}
      style={{
       color: Colors.pencilColor,
       fontSize: 13,
       fontFamily: FontFamily.latoRegular,
       textAlign: 'center',
       marginTop: '2%'
      }}>
      {userData?.data?.email ? userData?.data?.email : '--------'}
     </Text>
    </View>
    <View
     style={{
      height: 0.9,
      width: responsiveScreenWidth(70),
      marginTop: '8%',
      alignSelf: 'center',
      backgroundColor: Colors.darkGray
     }}
    />
    <View
     style={{
      width: '100%',
      marginTop: '8%',
      height: moderateScale(60),
      bgColor: 'red'
     }}>
     <CommonCard
      icon={HOME_ICON}
      count={''}
      title={'Home'}
      height={moderateScale(22)}
      width={moderateScale(22)}
      bgColor={selectedTab === 'Home' ? Colors.lightOrange : Colors.white}
      textColor={
       selectedTab === 'Home' ? Colors.darkOrange : Colors.pencilColor
      }
      tintColor={selectedTab === 'Home' ? Colors.darkOrange : Colors.black}
      onClick={() => {
       navigation.navigate('Home'), handleTabPress('Home');
      }}
     />
    </View>

    <View
     style={{
      width: '100%',
      marginTop: 12,
      height: moderateScale(60)
     }}>
     <CommonCard
      icon={PIPELINE}
      count={'10+'}
      isNew={true}
      height={moderateScale(25)}
      width={moderateScale(25)}
      title={'Pipeline'}
      bgColor={selectedTab === 'Pipeline' ? Colors.lightOrange : Colors.white}
      textColor={
       selectedTab === 'Pipeline' ? Colors.darkOrange : Colors.pencilColor
      }
      tintColor={selectedTab === 'Pipeline' ? Colors.darkOrange : Colors.black}
      onClick={() => {
       navigation.navigate('Pipeline'), handleTabPress('Pipeline');
      }}
     />
    </View>
    <View
     style={{
      width: '100%',
      marginTop: 12,
      height: moderateScale(60)
     }}>
     <CommonCard
      icon={JOBPOSITION}
      count={'10+'}
      isNew={true}
      height={moderateScale(25)}
      width={moderateScale(25)}
      title={'JobPosition'}
      bgColor={
       selectedTab === 'JobPosition' ? Colors.lightOrange : Colors.white
      }
      textColor={
       selectedTab === 'JobPosition' ? Colors.darkOrange : Colors.pencilColor
      }
      tintColor={
       selectedTab === 'JobPosition' ? Colors.darkOrange : Colors.black
      }
      onClick={() => {
       navigation.navigate('JobPosition'), handleTabPress('JobPosition');
      }}
     />
    </View>
    <View
     style={{
      width: '100%',
      marginTop: 12,
      height: moderateScale(60)
     }}>
     <CommonCard
      icon={LEAVE_ICON}
      count={'10+'}
      height={moderateScale(25)}
      width={moderateScale(25)}
      title={'Leaves'}
      bgColor={
       selectedTab === 'LeaveReasonDetail' ? Colors.lightOrange : Colors.white
      }
      textColor={
       selectedTab === 'LeaveReasonDetail'
        ? Colors.darkOrange
        : Colors.pencilColor
      }
      tintColor={
       selectedTab === 'LeaveReasonDetail' ? Colors.darkOrange : Colors.black
      }
      onClick={() => {
       navigation.navigate('LeaveReasonDetail'),
        handleTabPress('LeaveReasonDetail');
      }}
     />
    </View>
    {/* <View
     style={{
      width: '100%',
      marginTop: 12,
      height: moderateScale(60)
     }}>
     <CommonCard
      icon={USERICON}
      count={'10+'}
      isNew={true}
      title={'Activity'}
      height={moderateScale(18)}
      width={moderateScale(18)}
    //   bgColor={
    //    selectedTab === 'Activity' ? Colors.drawerBackground : Colors.white
    //   }
    //   textColor={
    //    selectedTab === 'Activity' ? Colors.drawerTextColor : Colors.pencilColor
    //   }
      
    //   tintColor={
    //    selectedTab === 'Activity' ? Colors.drawerIconColor : Colors.black
    //   }
    //   onClick={() => {
    //    navigation.navigate('Activity'), handleTabPress('Activity');
    //   }}
     />
    </View> */}
    {/* <View
     style={{
      width: '100%',
      marginTop: 12,
      height: moderateScale(60)
     }}>
     <CommonCard
      icon={USERICON}
      count={'10+'}
      isNew={true}
      title={'Audit'}
      height={moderateScale(18)}
      width={moderateScale(18)}
    //   bgColor={selectedTab === 'Audit' ? Colors.drawerBackground : Colors.white}
    //   textColor={
    //    selectedTab === 'Audit' ? Colors.drawerTextColor : Colors.pencilColor
    //   }
   
    //   tintColor={
    //    selectedTab === 'Audit' ? Colors.drawerIconColor : Colors.black
    //   }
    //   onClick={() => {
    //    navigation.navigate('Audit'), handleTabPress('Audit');
    //   }}
     />
    </View> */}
    {/* <View
     style={{
      position: 'absolute',
      bottom: moderateScale(12),
      padding: 3,
      left: responsiveScreenWidth(2)
     }}>
     <TouchableOpacity
      // onPress={() => logOut()}
      onPress={() => navigation.closeDrawer()}
      activeOpacity={0.5}
      style={{
       flexDirection: 'row',
       width: moderateScale(150),
       justifyContent: 'space-evenly',
       alignItems: 'center',
       padding: 7
      }}>
      <Image
       style={{
        width: moderateScale(34),
        height: moderateScale(34),
        tintColor: Colors.realRed
       }}
       source={DRAWER_LOGOUT}
      />
      <Text
       allowFontScaling={false}
       style={{
        color: Colors.realRed,
        fontFamily: FontFamily.medium,
        fontSize: 15,
        bottom: 1
       }}>
       Logout
      </Text>
     </TouchableOpacity>
    </View> */}
   </View>
  </SafeAreaView>
 );
};

export default CustomDrawer;
