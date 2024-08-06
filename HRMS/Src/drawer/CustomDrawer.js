import {
 View,
 Text,
 SafeAreaView,
 FlatList,
 TouchableOpacity,
 DeviceEventEmitter
} from 'react-native';
import React, { useEffect, useState } from 'react';
import CommonCard from './CommonCard';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../Constants/Colors';
import { USERICON } from '../Constants/Icons';
import { useAppSelector } from '../store';
import FontFamily from '../Constants/FontFamily';
import { Image } from 'react-native-elements';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import AsyncStorage from '@react-native-async-storage/async-storage';
const CustomDrawer = ({ navigation }) => {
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
     {/* {userData?.user?.avatar == '' ? (
      <TouchableOpacity onPress={() => navigation.navigate('ViewProfile')}>
       <Icon name="user" size={40} color={Colors.black} />
      </TouchableOpacity>
     ) : (
      <TouchableOpacity onPress={() => navigation.navigate('ViewProfile')}>
       <Image
        style={{
         width: moderateScale(55),
         height: moderateScale(55),
         borderRadius: 30
        }}
        source={USERICON}
       />
      </TouchableOpacity>
     )} */}
    </View>
    <View style={{ alignSelf: 'flex-start', marginLeft: '11%' }}>
     <Text
      allowFontScaling={false}
      style={{
       color: Colors.black,
       fontSize: 19,
       fontFamily: FontFamily.medium,
       textAlign: 'center',
       marginTop: '5%'
      }}>
      name
     </Text>
     <Text
      allowFontScaling={false}
      style={{
       color: Colors.pencilColor,
       fontSize: 11.5,
       fontFamily: FontFamily.poppinRegular,
       textAlign: 'center',
       marginTop: '2%'
      }}>
      email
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
      icon={USERICON}
      count={''}
      title={'Home'}
      height={moderateScale(18)}
      width={moderateScale(18)}
      //   bgColor={selectedTab === 'Home' ? Colors.drawerBackground : Colors.white}
      //   textColor={
      //    selectedTab === 'Home' ? Colors.drawerTextColor : Colors.pencilColor
      //   }

      //   tintColor={selectedTab === 'Home' ? Colors.drawerIconColor : Colors.black}
      //   onClick={() => {
      //    navigation.navigate('Home'), handleTabPress('Home');
      //   }}
     />
    </View>

    <View
     style={{
      width: '100%',
      marginTop: 12,
      height: moderateScale(60)
     }}>
     <CommonCard
      icon={USERICON}
      count={'10+'}
      isNew={true}
      height={moderateScale(18)}
      width={moderateScale(18)}
      title={'Project'}

      //   bgColor={
      //    selectedTab === 'Project' ? Colors.drawerBackground : Colors.white
      //   }
      //   textColor={
      //    selectedTab === 'Project' ? Colors.drawerTextColor : Colors.pencilColor
      //   }

      //   tintColor={
      //    selectedTab === 'Project' ? Colors.drawerIconColor : Colors.black
      //   }
      //   onClick={() => {
      //    navigation.navigate('Project'), handleTabPress('Project');
      //   }}
     />
    </View>
    <View
     style={{
      width: '100%',
      marginTop: 12,
      height: moderateScale(60)
     }}>
     <CommonCard
      icon={USERICON}
      count={'10+'}
      height={moderateScale(18)}
      width={moderateScale(18)}
      title={'Tasks'}
      //   bgColor={
      //    selectedTab === 'ToDoTask' ? Colors.drawerBackground : Colors.white
      //   }
      //   textColor={
      //    selectedTab === 'ToDoTask' ? Colors.drawerTextColor : Colors.pencilColor
      //   }

      //   tintColor={
      //    selectedTab === 'ToDoTask' ? Colors.drawerIconColor : Colors.black
      //   }
      //   onClick={() => {
      //    navigation.navigate('ToDoTask'), handleTabPress('ToDoTask');
      //   }}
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
