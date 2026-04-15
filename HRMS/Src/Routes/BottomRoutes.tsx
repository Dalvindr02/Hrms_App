import React, { useRef } from 'react';
import {
 Dimensions,
 Platform,
 StyleSheet,
 View,
 SafeAreaView,
 Image
} from 'react-native';
import 'react-native-gesture-handler';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../Constants/Colors';
import { createStackNavigator } from '@react-navigation/stack';
import ApplyLeave from '../Screen/ApplyLeave/ApplyLeave';
import Schedule from '../Screen/Schedule/Schedule';
import Home from '../Screen/Home/Home';
import LeaveReasonDetail from '../Screen/LeaveReasonDetail/LeaveReasonDetail';
import ApplyLeaveDetail from '../Screen/ApplyLeaveDetail/ApplyLeaveDetail';
import {
 CALENDAR,
 CHAT,
 HOMETAB,
 LEAVE_TAB,
 PROFILE_TAB
} from '../Constants/Icons';
import Profile from '../Screen/Profile/Profile';
import Account from '../Screen/Account/Account';
import Chat from '../Screen/Chat/Chat';
import Attendance from '../Screen/Attendance/Attendance';
import ViewLeave from '../Screen/LeaveReasonDetail/ViewLeave/ViewLeave';
import Opertaions from '../Screen/ApplyLeave/Operations/Operations';
import ViewAll from '../Screen/ViewAll/ViewAll';
import VerifyLeaveList from '../Screen/VerifyLeaveList/VerifyLeaveList';
import ViewLeaveList from '../Screen/VerifyLeaveList/ViewLeaveList/ViewLeaveList';
import MaternityLeave from '../Screen/ApplyLeaveScreen/MaternityLeave/MaternityLeave';
import CasualLeave from '../Screen/ApplyLeaveScreen/CasualLeave/CasualLeave';
import PlannedLeave from '../Screen/ApplyLeaveScreen/PlannedLeave/PlannedLeave';
import SickLeave from '../Screen/ApplyLeaveScreen/SickLeave/SickLeave';
import ShortDayLeave from '../Screen/ApplyLeaveScreen/ShortDayleave/ShortDayLeave';
import EmergencyLeave from '../Screen/ApplyLeaveScreen/EmergencyLeave/EmergencyLeave';
import EarnedLeave from '../Screen/ApplyLeaveScreen/EarnedLeave/EarnedLeave';
import EditLeave from '../Screen/EditLeave/EditLeave';
import OverTime from '../Screen/OverTime/OverTime';
import CompOff from '../Screen/CompOff/CompOff';
import Expense from '../Screen/Expense/Expense';
import Shift from '../Screen/Shift/Shift';
import Assets from '../Screen/Assets/Assets';
import ShowOverTime from '../Screen/OverTime/ShowOverTime';
import ShowExpense from '../Screen/Expense/ShowExpense';
import ShowCompOff from '../Screen/CompOff/ShowCompOff';
import TotalLeaveList from '../Screen/TotalLeaveList/TotalLeaveList';
import Pipeline from '../Screen/Pipeline/Pipeline';
import ViewUserDetail from '../Screen/Pipeline/ViewUserDetail/ViewUserDetail';
import JobPosition from '../Screen/JobPosition/JobPosition';
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

export default function BottomRoutes() {
 return (
  <SafeAreaView style={styles.container}>
   <Tab.Navigator
    screenOptions={{
     headerShown: false,
     tabBarStyle: styles.tabStyle
    }}
    //@ts-ignore
    tabBarOptions={{
     showLabel: false
    }}>
    <Tab.Screen
     name="homeTab"
     component={homeTab}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={[
         styles.iconStyle
         //  { backgroundColor: focused ? 'gray' : 'none' }
        ]}>
        <Image
         style={{
          width: focused ? moderateScale(30) : moderateScale(24),
          height: focused ? moderateScale(30) : moderateScale(24),
          bottom: focused ? 2 : 0,
          tintColor: focused ? Colors.white : Colors.gray
         }}
         source={HOMETAB}
        />
       </View>
      )
     }}
    />
    <Tab.Screen
     name="scheduleTab"
     component={scheduleTab}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={[
         styles.iconStyle
         //  { backgroundColor: focused ? 'gray' : 'none' }
        ]}>
        <Image
         style={{
          width: focused ? moderateScale(30) : moderateScale(24),
          height: focused ? moderateScale(30) : moderateScale(24),
          tintColor: focused ? Colors.white : Colors.gray
         }}
         source={CALENDAR}
        />
       </View>
      )
     }}
    />
    <Tab.Screen
     name="chat"
     component={Chat}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={{
         width: moderateScale(60),
         height: moderateScale(60),
         justifyContent: 'center',
         alignItems: 'center',
         backgroundColor: Colors.black,
         borderWidth: 2,
         borderColor: Colors.white,
         borderRadius: 40,
         position: 'absolute',
         bottom: Platform.OS == 'android' ? moderateScale(30) : moderateScale(5)
        }}>
        <Image
         style={{
          width: focused ? moderateScale(28) : moderateScale(24),
          height: focused ? moderateScale(28) : moderateScale(24),
          top: 1,
          tintColor: focused ? Colors.white : Colors.gray
         }}
         source={CHAT}
        />
       </View>
      )
     }}
     //  listeners={{
     //   tabPress: (e) => {
     //    // Prevent default action
     //    e.preventDefault();`
     //   }
     //  }}
    />
    <Tab.Screen
     name="leaveTab"
     component={leaveTab}
     options={{
      tabBarIcon: ({ focused }) => (
       <View
        style={[
         styles.iconStyle
         //  { backgroundColor: focused ? 'gray' : 'none' }
        ]}>
        <Image
         style={{
          width: focused ? moderateScale(30) : moderateScale(24),
          height: focused ? moderateScale(30) : moderateScale(24),
          tintColor: focused ? Colors.white : Colors.gray
         }}
         source={LEAVE_TAB}
        />
        {/* <AntDesign size={22} name="calendar" color="white" /> */}
       </View>
      )
     }}
    />
    <Tab.Screen
     name="profileTab"
     component={profileTab}
     options={{
      tabBarIcon: ({ focused }) => (
       <View style={[styles.iconStyle]}>
        <Image
         style={{
          width: focused ? moderateScale(26) : moderateScale(22),
          height: focused ? moderateScale(26) : moderateScale(22),
          bottom: focused ? 2 : 0,
          tintColor: focused ? Colors.white : Colors.gray
         }}
         source={PROFILE_TAB}
        />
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
   <Stack.Screen name="Operations" component={Opertaions} />
   <Stack.Screen name="ApplyLeave" component={ApplyLeave} />
   <Stack.Screen name="ApplyLeaveDetail" component={ApplyLeaveDetail} />
   <Stack.Screen name="MaternityLeave" component={MaternityLeave} />
   <Stack.Screen name="PlannedLeave" component={PlannedLeave} />
   <Stack.Screen name="SickLeave" component={SickLeave} />
   <Stack.Screen name="ShortDayLeave" component={ShortDayLeave} />
   <Stack.Screen name="EmergencyLeave" component={EmergencyLeave} />
   <Stack.Screen name="EarnedLeave" component={EarnedLeave} />
   <Stack.Screen name="CasualLeave" component={CasualLeave} />
   <Stack.Screen name="ViewLeave" component={ViewLeave} />
   <Stack.Screen name="EditLeave" component={EditLeave} />
   <Stack.Screen name="LeaveReasonDetail" component={LeaveReasonDetail} />
   <Stack.Screen name="VerifyLeaveList" component={VerifyLeaveList} />
   <Stack.Screen name="TotalLeaveList" component={TotalLeaveList} />
   <Stack.Screen name="ViewLeaveList" component={ViewLeaveList} />
   <Stack.Screen name="OverTime" component={OverTime} />
   <Stack.Screen name="ShowOverTime" component={ShowOverTime} />
   <Stack.Screen name="CompOff" component={CompOff} />
   <Stack.Screen name="Expense" component={Expense} />
   <Stack.Screen name="ShowExpense" component={ShowExpense} />
   <Stack.Screen name="ShowCompOff" component={ShowCompOff} />
   <Stack.Screen name="Shift" component={Shift} />
   <Stack.Screen name="Assets" component={Assets} />
  </Stack.Navigator>
 );
};
const profileTab = () => {
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false
   }}>
   <Stack.Screen name="Account" component={Account} />
   <Stack.Screen name="Profile" component={Profile} />
  </Stack.Navigator>
 );
};
const scheduleTab = () => {
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false
   }}>
   <Stack.Screen name="Schedule" component={Schedule} />
   <Stack.Screen name="Attendance" component={Attendance} />
  </Stack.Navigator>
 );
};
const homeTab = () => {
 ``;
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false
   }}>
   <Stack.Screen name="Home" component={Home} />
   <Stack.Screen name="ApplyLeave" component={ApplyLeave} />
   <Stack.Screen name="ApplyLeaveDetail" component={ApplyLeaveDetail} />
   <Stack.Screen name="MaternityLeave" component={MaternityLeave} />
   <Stack.Screen name="PlannedLeave" component={PlannedLeave} />
   <Stack.Screen name="SickLeave" component={SickLeave} />
   <Stack.Screen name="ShortDayLeave" component={ShortDayLeave} />
   <Stack.Screen name="EmergencyLeave" component={EmergencyLeave} />
   <Stack.Screen name="EarnedLeave" component={EarnedLeave} />
   <Stack.Screen name="CasualLeave" component={CasualLeave} />
   <Stack.Screen name="ViewLeave" component={ViewLeave} />
   <Stack.Screen name="EditLeave" component={EditLeave} />
   <Stack.Screen name="LeaveReasonDetail" component={LeaveReasonDetail} />
   <Stack.Screen name="VerifyLeaveList" component={VerifyLeaveList} />
   <Stack.Screen name="ViewLeaveList" component={ViewLeaveList} />
   <Stack.Screen name="ViewAll" component={ViewAll} />
   <Stack.Screen name="Pipeline" component={Pipeline} />
   <Stack.Screen name="JobPosition" component={JobPosition} />
   <Stack.Screen name="ViewUserDetail" component={ViewUserDetail} />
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
 },
 tabStyle: {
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
});
