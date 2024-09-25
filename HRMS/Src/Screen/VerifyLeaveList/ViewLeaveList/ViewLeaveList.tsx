import React, { useEffect, useState } from 'react';
import {
 BackHandler,
 DeviceEventEmitter,
 Image,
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
import { useDispatch, useSelector } from 'react-redux';
import { verifyUserLeave } from '../../../Modules/verifyUserLeave';
import { unVerifyUserLeave } from '../../../Modules/unVerifyUserLeave';
import { showToast } from '../../../Component/ShowMessages';
import { setAdjustNothing } from 'rn-android-keyboard-adjust';
import PopUp from './PopUp';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Loader from '../../../Component/Loader';
import FontFamily from '../../../Constants/FontFamily';
export default function ViewLeave(props: any) {
 const [leaveArr, setLeaveArr] = useState<any>('');
 const leaveId = props?.route?.params?.item;
 const [modalVisible, setModalVisible] = useState(false);
 const [modalHide, setmodalHide] = useState(false);
 const { loading } = useSelector((state: any) => state.verifyUserLeave);
 const { loadingData } = useSelector((state: any) => state.getUserVerifyLeave);

 const { unVerifyLoading } = useSelector(
  (state: any) => state.unVerifyUserLeave
 );

 const [reason, setReason] = useState('');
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
   console.warn('123t', leaveArr[0]?.from_time);
  });
 };
 useEffect(() => {
  getUserLeaves();
  setAdjustNothing();
  return () => {
   setAdjustNothing();
  };
 }, []);
 const verifyLeave = () => {
  let data = {
   id: leaveArr[0]?.id,
   remark: reason
  };
  dispatch<any>(verifyUserLeave(data)).then(
   (response: {
    payload: {
     data: { status: boolean; message: string };
     message: string;
    };
   }) => {
    console.warn('res login api', response?.payload?.data?.status);

    if (response.payload?.data.status == true) {
     showToast(response.payload?.data?.message);
     DeviceEventEmitter.emit('verifyLeave', {
      Signal: true
     });
     setModalVisible(!modalVisible);
     navigation.goBack();
    } else if (response.payload?.data.status == false) {
     showToast(
      response.payload?.data?.message
       ? response.payload?.data?.message
       : 'Network error ,please try again later'
     );
    } else {
     showToast(
      response.payload?.data?.message
       ? response.payload?.data?.message
       : 'Network error ,please try again later'
     );
    }
   }
  );
 };
 const unVerifyLeave = () => {
  let data = {
   id: leaveArr[0]?.id,
   remark: reason
  };
  dispatch<any>(unVerifyUserLeave(data)).then(
   (response: {
    payload: {
     data: { status: boolean; message: string };
     message: string;
    };
   }) => {
    console.warn('res login api', response?.payload?.data?.status);
    console.warn(' api message', response?.payload?.message);
    console.warn('api data', response?.payload?.data);

    if (response.payload?.data.status == true) {
     showToast(response.payload?.data?.message);
     DeviceEventEmitter.emit('verifyLeave', {
      Signal: true
     });
     setmodalHide(!modalHide);
     navigation.goBack();
    } else if (response.payload?.data.status == false) {
     showToast(
      response.payload?.data?.message
       ? response.payload?.data?.message
       : 'Network error ,please try again later'
     );
    } else {
     showToast(
      response.payload?.data?.message
       ? response.payload?.data?.message
       : 'Network error ,please try again later'
     );
    }
   }
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Verify Leave'} />

   <View style={Styles.container}>
    {/* <Text style={Styles.headingText}>{leaveType}</Text> */}

    <View style={Styles.mainView}>
     <ScrollView showsVerticalScrollIndicator={false}>
      <View style={Styles.profileView}>
       {leaveArr[0]?.emp_pic == '' || leaveArr[0]?.emp_pic == null ? (
        <Icon name="user" size={65} color={Colors.black} />
       ) : (
        <Image
         style={Styles.userView}
         //@ts-ignore
         source={{ uri: leaveArr[0]?.emp_pic }}
        />
       )}
      </View>
      <View style={[Styles.textView, { top: 20, marginTop: '1%' }]}>
       <Text allowFontScaling={false} style={[Styles.dateText]}>
        Leave Type
       </Text>
       <Text allowFontScaling={false} style={[Styles.dateText]}>
        Total Days
       </Text>
      </View>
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
       <Text allowFontScaling={false} style={[Styles.dateText]}>
        Date From
       </Text>
       <Text allowFontScaling={false} style={[Styles.dateText]}>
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
        <Text allowFontScaling={false} style={[Styles.dateText]}>
         Start Time
        </Text>
        <Text allowFontScaling={false} style={[Styles.dateText]}>
         End Time
        </Text>
       </View>
       <View style={Styles.dateMainView}>
        <View style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {leaveArr[0]?.from_time}
         </Text>
        </View>

        <View style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {leaveArr[0]?.to_time}
         </Text>
        </View>
       </View>
       <View style={[Styles.textView, { top: 20, marginTop: '1%' }]}>
        <Text allowFontScaling={false} style={[Styles.dateText]}>
         Total Time
        </Text>
        <Text allowFontScaling={false} style={[Styles.dateText]}>
         Applied Date
        </Text>
       </View>
       <View style={[Styles.dateMainView, { marginTop: '5%' }]}>
        <View style={[Styles.totalBtn]}>
         <Text
          allowFontScaling={false}
          style={[Styles.totalText, { fontSize: 11 }]}>
          Total:- {leaveArr[0]?.time_hours ? leaveArr[0]?.time_hours : 'Time'}
         </Text>
        </View>
        <View style={[Styles.totalBtn]}>
         <Text
          allowFontScaling={false}
          style={[Styles.totalText, { fontSize: 11 }]}>
          {moment(leaveArr[0]?.created_at).format('YYYY-MM-DD')}
         </Text>
        </View>
       </View>
      </View>
      <PopUp
       visible={modalVisible}
       closeModal={() => verifyLeave()}
       cancelModal={() => setModalVisible(!modalVisible)}
       onChangeText={(text: any) => setReason(text)}
       reason={reason}
       loading={loading}
      />
      <PopUp
       visible={modalHide}
       closeModal={() => unVerifyLeave()}
       cancelModal={() => setmodalHide(!modalHide)}
       onChangeText={(text: any) => setReason(text)}
       reason={reason}
       loading={unVerifyLoading}
      />
      <Text
       allowFontScaling={false}
       style={{
        bottom: 10,
        color: Colors.black,
        fontFamily: FontFamily.firaRegular,
        fontSize: 15,
        marginLeft: '6%',
        marginTop: '-3%'
       }}>
       Reason
      </Text>
      <View style={[Styles.reasonView, { marginTop: '-1%' }]}>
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

      {leaveArr[0]?.verified_status == 1 ? (
       <TouchableOpacity
        disabled={true}
        style={[
         Styles.verifyBtn,
         {
          alignSelf: 'center',
          marginTop: '5%',
          backgroundColor: Colors.green,
          width: responsiveScreenWidth(70)
         }
        ]}>
        <Text
         allowFontScaling={false}
         style={[Styles.verifyText, { color: Colors.white }]}>
         Verified
        </Text>
       </TouchableOpacity>
      ) : leaveArr[0]?.verified_status == 2 ? (
       <TouchableOpacity
        disabled={true}
        style={[
         Styles.unVerifyBtn,
         {
          alignSelf: 'center',
          marginTop: '5%',
          backgroundColor: Colors.pureRed,
          width: responsiveScreenWidth(70)
         }
        ]}>
        <Text
         allowFontScaling={false}
         style={[Styles.unVerifyText, { color: Colors.white }]}>
         Unverified
        </Text>
       </TouchableOpacity>
      ) : leaveArr[0]?.verified_status == 4 ? (
       <TouchableOpacity
        disabled={true}
        style={[
         Styles.unVerifyBtn,
         {
          alignSelf: 'center',
          marginTop: '5%',
          backgroundColor: Colors.pureRed,
          width: responsiveScreenWidth(70)
         }
        ]}>
        <Text
         allowFontScaling={false}
         style={[Styles.unVerifyText, { color: Colors.white }]}>
         Cancelled
        </Text>
       </TouchableOpacity>
      ) : (
       <View style={Styles.bottomView}>
        <TouchableOpacity
         onPress={() => setmodalHide(true)}
         style={Styles.unVerifyBtn}>
         <Text allowFontScaling={false} style={Styles.unVerifyText}>
          Unverify
         </Text>
        </TouchableOpacity>
        <TouchableOpacity
         onPress={() => setModalVisible(true)}
         style={Styles.verifyBtn}>
         <Text allowFontScaling={false} style={Styles.verifyText}>
          Verify
         </Text>
        </TouchableOpacity>
       </View>
      )}

      <View style={{ height: moderateScale(30) }} />
     </ScrollView>
    </View>
   </View>
   {/* <View style={{ height: moderateScale(50) }} /> */}
  </SafeAreaView>
 );
}
