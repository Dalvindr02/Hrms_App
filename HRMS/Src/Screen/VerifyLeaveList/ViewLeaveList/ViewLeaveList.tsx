import React, { useEffect, useState } from 'react';
import {
 BackHandler,
 SafeAreaView,
 ScrollView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import TopHeader from '../../../Component/TopHeader/TopHeader';
import Colors from '../../../Constants/Colors';
import { TextInput } from 'react-native-gesture-handler';
import Styles from './Styles';
import moment from 'moment';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getUserVerifyLeave } from '../../../Modules/getUserVerifyLeave';
import { useDispatch } from 'react-redux';
import FontFamily from '../../../Constants/FontFamily';
export default function ViewLeave(props: any) {
 const [leaveArr, setLeaveArr] = useState<any>('');
 const leaveId = props?.route?.params?.item;

 console.warn(leaveId);
 const navigation = useNavigation();
 const dispatch = useDispatch();
 useFocusEffect(
  React.useCallback(() => {
   const onBackPress = () => {
    navigation.goBack();
    // Return true to stop default back navigation
    // Return false to keep default back navigation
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
 const getUserLeaves = () => {
  //@ts-ignore
  dispatch<any>(getUserVerifyLeave(leaveId)).then((response: any) => {
   console.warn('view leave list', response?.payload.data);
   setLeaveArr(response?.payload.data);
   console.warn('123t', leaveArr);
  });
 };
 useEffect(() => {
  getUserLeaves();
 }, []);
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Verify Leave'} />

   <View style={Styles.container}>
    {/* <Text style={Styles.headingText}>{leaveType}</Text> */}
    <View style={Styles.mainView}>
     <ScrollView showsVerticalScrollIndicator={false}>
      <View style={Styles.dateMainView}>
       <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {leaveArr[0]?.leave_type}
        </Text>
        {/* <SimpleLineIcons name="arrow-down" size={18} color={Colors.black} /> */}
       </TouchableOpacity>
       <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {leaveArr[0]?.days} Days
        </Text>
        {/* <SimpleLineIcons name="arrow-down" size={18} color={Colors.black} /> */}
       </TouchableOpacity>
      </View>
      <View style={Styles.textView}>
       <Text style={[Styles.dateText, { right: moderateScale(24) }]}>
        Date From
       </Text>
       <Text style={[Styles.dateText, { left: moderateScale(5) }]}>
        Date To
       </Text>
      </View>
      <View style={Styles.dateMainView}>
       <View style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {moment(leaveArr[0]?.date_from).format('ddd D MMM YYYY')}
        </Text>
        {/* <Image style={Styles.dateIcon} source={DATE_ICON} /> */}
       </View>

       <View style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {moment(leaveArr[0]?.date_to).format('ddd D MMM YYYY')}
        </Text>
       </View>
      </View>
      <View>
       <View style={Styles.textView}>
        <Text style={[Styles.dateText, { right: moderateScale(24) }]}>
         Start Time
        </Text>
        <Text style={[Styles.dateText, { left: moderateScale(9) }]}>
         End Time
        </Text>
       </View>
       <View style={Styles.dateMainView}>
        <View style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {moment(leaveArr[0]?.from_time).format('hh:MM')}
         </Text>
        </View>

        <View style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {moment(leaveArr[0]?.to_time).format('hh:MM')}
         </Text>
        </View>
       </View>
       <View style={[Styles.totalBtn, { marginLeft: '4%', marginTop: '7%' }]}>
        <Text
         allowFontScaling={false}
         style={[Styles.totalText, { fontSize: 11 }]}>
         Total {leaveArr[0]?.time_hours} hours
        </Text>
       </View>
      </View>

      <View style={Styles.reasonView}>
       <TextInput
        value={leaveArr[0]?.reason}
        allowFontScaling={false}
        editable={false}
        placeholder="Reason"
        placeholderTextColor={Colors.black}
        multiline={true}
        style={Styles.reasonInput}
       />
      </View>

      <View
       style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: moderateScale(300),
        alignSelf: 'center',
        padding: 5,
        marginTop: '10%'
       }}>
       <TouchableOpacity
        style={{
         justifyContent: 'center',
         alignItems: 'center',
         width: moderateScale(100),
         padding: 9,
         backgroundColor: Colors.white,
         borderWidth: 1,
         borderColor: Colors.pureRed,
         borderRadius: 5
        }}>
        <Text
         allowFontScaling={false}
         style={{
          color: Colors.black,
          fontFamily: FontFamily.firaRegular,
          fontSize: 15
         }}>
         Unverify
        </Text>
       </TouchableOpacity>
       <TouchableOpacity
        style={{
         justifyContent: 'center',
         alignItems: 'center',
         width: moderateScale(100),
         padding: 10,
         backgroundColor: Colors.green,
         borderRadius: 5
        }}>
        <Text
         allowFontScaling={false}
         style={{
          color: Colors.white,
          fontFamily: FontFamily.firaRegular,
          fontSize: 15
         }}>
         Verify
        </Text>
       </TouchableOpacity>
      </View>
      <View style={{ height: moderateScale(30) }} />
     </ScrollView>
    </View>
   </View>
   {/* <View style={{ height: moderateScale(50) }} /> */}
  </SafeAreaView>
 );
}
