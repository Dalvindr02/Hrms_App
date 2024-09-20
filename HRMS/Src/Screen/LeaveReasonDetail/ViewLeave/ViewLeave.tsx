import React, { useState } from 'react';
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
import { useSelector, useDispatch } from 'react-redux';
import { cancelUserLeave } from '../../../Modules/cancelUserLeave';
import PopUp from './PopUp';
import { showToast } from '../../../Component/ShowMessages';
import Loader from '../../../Component/Loader';
import { submitUserLeave } from '../../../Modules/submitUserLeave';
export default function ViewLeave(props: any) {
 const [toggleValue, setToggleValue] = useState(0);
 const leaveData = props?.route?.params?.item;
 console.warn(leaveData);
 const [modalVisible, setModalVisible] = useState(false);
 const [reason, setReason] = useState('');
 const dispatch = useDispatch();
 const { loading } = useSelector((state: any) => state.cancelUserLeave);
 const { submitLoading } = useSelector((state: any) => state.submitUserLeave);

 const navigation = useNavigation();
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
 const cancelLeave = () => {
  let data = {
   id: leaveData?.id,
   remark: reason
  };
  dispatch<any>(cancelUserLeave(data)).then(
   (response: {
    payload: { data: { status: boolean; message: string }; message: string };
   }) => {
    console.warn('res login api', response?.payload?.data?.status);
    console.warn(' api message', response?.payload?.message);
    console.warn('api data', response?.payload?.data);

    if (response.payload?.data.status == true) {
     showToast(response.payload?.data?.message);
     DeviceEventEmitter.emit('cancelLeave', {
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
 const submitLeave = () => {
  let data = {
   id: leaveData?.id
  };
  dispatch<any>(submitUserLeave(data)).then(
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
     DeviceEventEmitter.emit('cancelLeave', {
      Signal: true
     });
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
   <TopHeader heading={'Application'} />
   {submitLoading == true ? <Loader /> : null}
   <View style={Styles.container}>
    {/* <Text style={Styles.headingText}>{leaveType}</Text> */}
    <View style={Styles.mainView}>
     <ScrollView showsVerticalScrollIndicator={false}>
      <View style={Styles.dateMainView}>
       <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {leaveData?.leaveType}
        </Text>
        {/* <SimpleLineIcons name="arrow-down" size={18} color={Colors.black} /> */}
       </TouchableOpacity>
       <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {leaveData?.days} Days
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
         {moment(leaveData?.date_from).format('ddd D MMM YYYY')}
        </Text>
        {/* <Image style={Styles.dateIcon} source={DATE_ICON} /> */}
       </View>

       <View style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {moment(leaveData?.date_to).format('ddd D MMM YYYY')}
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
          {leaveData?.from_time}
         </Text>
        </View>

        <View style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {leaveData?.to_time}
         </Text>
        </View>
       </View>
       <View
        style={{
         flexDirection: 'row',
         justifyContent: 'space-between',
         alignItems: 'center',
         width: '93%',
         alignSelf: 'center'
        }}>
        <View style={[Styles.totalBtn, { marginTop: '7%' }]}>
         <Text
          allowFontScaling={false}
          style={[Styles.totalText, { fontSize: 11 }]}>
          Total {leaveData?.time_hours}
         </Text>
        </View>
        <View style={[Styles.totalBtn, { marginTop: '7%' }]}>
         <Text
          allowFontScaling={false}
          style={[Styles.totalText, { fontSize: 11 }]}>
          Balance {leaveData?.leave_balance}
         </Text>
        </View>
       </View>
      </View>

      <View style={Styles.reasonView}>
       <TextInput
        value={leaveData?.reason}
        allowFontScaling={false}
        editable={false}
        placeholder="Reason"
        placeholderTextColor={Colors.black}
        multiline={true}
        style={Styles.reasonInput}
       />
      </View>
      <PopUp
       visible={modalVisible}
       closeModal={() => cancelLeave()}
       cancelModal={() => setModalVisible(!modalVisible)}
       onChangeText={(text: any) => setReason(text)}
       reason={reason}
       loading={loading}
      />
      {leaveData?.verified_status == 1 && leaveData?.applied == 0 ? (
       <View style={Styles.btnMainView}>
        <TouchableOpacity
         onPress={() => submitLeave()}
         style={[
          Styles.applyBtn,
          { backgroundColor: Colors.btnGreen, borderWidth: 0 }
         ]}>
         <Text allowFontScaling={false} style={Styles.applyText}>
          Submit
         </Text>
        </TouchableOpacity>
       </View>
      ) : leaveData?.status == 1 ? null : leaveData?.applied ==
        1 ? null : leaveData?.status == 4 ? null : leaveData?.verified_status ==
        4 ? null : (
       <View style={Styles.btnMainView}>
        <TouchableOpacity
         onPress={() => setModalVisible(true)}
         style={Styles.applyBtn}>
         <Text allowFontScaling={false} style={Styles.applyText}>
          Cancel
         </Text>
        </TouchableOpacity>
       </View>
      )}
      {/* {leaveData?.applied == 1 && (
       <View style={Styles.btnMainView}>
        <TouchableOpacity
         onPress={() => submitLeave()}
         style={[
          Styles.applyBtn,
          { backgroundColor: Colors.btnGreen, borderWidth: 0 }
         ]}>
         <Text allowFontScaling={false} style={Styles.applyText}>
          Submit
         </Text>
        </TouchableOpacity>
       </View>
      )} */}
      <View style={{ height: moderateScale(30) }} />
     </ScrollView>
    </View>
   </View>
   {/* <View style={{ height: moderateScale(50) }} /> */}
  </SafeAreaView>
 );
}
