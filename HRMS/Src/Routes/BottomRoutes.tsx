import React, { useRef } from 'react';
import {
 Animated,
 Dimensions,
 Platform,
 StyleSheet,
 View,
 SafeAreaView
} from 'react-native';
import 'react-native-gesture-handler';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
//@ts-ignore
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../Constants/Colors';
import { createStackNavigator } from '@react-navigation/stack';
import ApplyLeave from '../Screen/ApplyLeave/ApplyLeave';
import Schedule from '../Screen/Schedule/Schedule';
import Home from '../Screen/Home/Home';
import Profile from '../Screen/Profile/Profile';
import LeaveReasonDetail from '../Screen/LeaveReasonDetail/LeaveReasonDetail';
import ApplyLeaveDetail from '../Screen/ApplyLeaveDetail/ApplyLeaveDetail';
// import MainScreen from '../Screens/MainScreen/MainScreen';
// import WorkSpace from '../Screens/WorkSpace/WorkSpace';
// import Profile from '../Screens/Profile/Profile';
// import Attendance from '../Screens/Attendance/Attendance';
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

export default function BottomRoutes() {
 const tabOffsetValue = useRef(new Animated.Value(0)).current;

 return (
  <SafeAreaView style={styles.container}>
   <Tab.Navigator
    screenOptions={{
     headerShown: false,
     tabBarStyle: {
      backgroundColor: Colors.black,
      height: moderateScale(60),
      bottom: Platform.OS == 'android' ? 2 : -6,
      width: '94%',
      alignItems: 'center',
      alignSelf: 'center',
      borderRadius: moderateScale(27),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 0.5 },
      shadowOpacity: 0.5,
      shadowRadius: 2,
      elevation: 5
     }
    }}
    //@ts-ignore
    tabBarOptions={{
     showLabel: false
    }}>
    <Tab.Screen
     name="Home"
     component={Home}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={[
         styles.iconStyle,
         { backgroundColor: focused ? 'gray' : 'none' }
        ]}>
        <Icon size={25} name="home-outline" color="white" />
       </View>
      )
     }}
    />
    <Tab.Screen
     name="Schedule"
     component={Schedule}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={[
         styles.iconStyle,
         { backgroundColor: focused ? 'gray' : 'none' }
        ]}>
        <AntDesign size={22} name="calendar" color="white" />
       </View>
      )
     }}
    />
    <Tab.Screen
     name="leaveTab"
     component={leaveTab}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={[
         styles.iconStyle,
         { backgroundColor: focused ? 'gray' : 'none' }
        ]}>
        <AntDesign size={22} name="calendar" color="white" />
       </View>
      )
     }}
    />
    <Tab.Screen
     name="profile"
     component={Profile}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={[
         styles.iconStyle,
         { backgroundColor: focused ? 'gray' : 'none' }
        ]}>
        <AntDesign size={22} name="user" color="white" />
       </View>
      )
     }}
    />
   </Tab.Navigator>
  </SafeAreaView>
 );
}
const leaveTab = () => {
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false
   }}>
   <Stack.Screen name="LeaveReasonDetail" component={LeaveReasonDetail} />
   <Stack.Screen name="ApplyLeave" component={ApplyLeave} />
   <Stack.Screen name="ApplyLeaveDetail" component={ApplyLeaveDetail} />
  </Stack.Navigator>
 );
};
function getWidth() {
 let width = Dimensions.get('window').width;
 width = width - 80;
 return width / 5;
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: '#fff',
  justifyContent: 'center'
 },
 iconStyle: {
  position: 'absolute',
  top: 15,
  width: moderateScale(35),
  height: moderateScale(35),
  borderRadius: 20,
  justifyContent: 'center',
  alignItems: 'center'
 },
 iconLine: {
  width: getWidth() - 15,
  height: 2,
  backgroundColor: '#A020F0',
  position: 'absolute',
  bottom: Platform.OS == 'ios' ? moderateScale(76) : moderateScale(50),
  left: moderateScale(24),
  right: 0,
  borderRadius: moderateScale(20)
 }
});
