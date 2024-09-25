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
import { reviseUserLeave } from '../../../Modules/reviseUserLeave';
import { submitUserLeave } from '../../../Modules/submitUserLeave';
import FontFamily from '../../../Constants/FontFamily';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { getLeaveList } from '../../../Modules/getLeaveList';
import DocumentPicker from 'react-native-document-picker';
import { EDIT_ICON } from '../../../Constants/Icons';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
export default function ViewLeave(props: any) {
 const [toggleValue, setToggleValue] = useState(0);
 const leaveData = props?.route?.params?.item;
 console.warn(leaveData);
 const [modalVisible, setModalVisible] = useState(false);
 const [reviseVisible, setreviseVisible] = useState(false);
 const [reason, setReason] = useState('');
 const [reviseReason, setreviseReason] = useState('');
 const [fileUrl, setFileUrl] = useState('');

 const dispatch = useDispatch();
 const { loading } = useSelector((state: any) => state.cancelUserLeave);
 const { reviseLoading } = useSelector((state: any) => state.reviseUserLeave);
 const currentDate = moment().format('YYYY-MM-DD');
 const navigation = useNavigation<any>();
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
  dispatch<any>(getLeaveList()).then((response: any) => {
   console.warn('leave list 123', response?.payload.data?.leaves);
  });
 };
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
     getUserLeaves();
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
 const reviseLeave = () => {
  //@ts-ignore
  dispatch<any>(reviseUserLeave(leaveData?.id)).then(
   (response: {
    payload: {
     data: { status: boolean; message: string };
     message: string;
     status: boolean;
    };
   }) => {
    // console.warn('res revise api', response?.payload?.data?.status);
    // console.warn(' api message', response?.payload?.message);
    console.warn('api data 123 revise', response?.payload);
    if (response.payload?.status == true) {
     showToast(response.payload?.message);
     DeviceEventEmitter.emit('cancelLeave', {
      Signal: true
     });
     navigation.goBack();
    } else if (response.payload?.status == false) {
     showToast(
      response.payload?.message
       ? response.payload?.message
       : 'Network error ,please try again later'
     );
    } else {
     showToast(
      response.payload?.message
       ? response.payload?.message
       : 'Network error ,please try again later'
     );
    }
   }
  );
 };
 const submitLeave = () => {
  //@ts-ignore
  dispatch<any>(submitUserLeave(leaveData?.id)).then(
   (response: {
    payload: {
     data: { status: boolean; message: string };
     message: string;
     status: boolean;
    };
   }) => {
    // console.warn('res revise api', response?.payload?.data?.status);
    // console.warn(' api message', response?.payload?.message);
    console.warn('api data 123 revise', response?.payload);
    if (response.payload?.data?.status == true) {
     showToast(response.payload?.data?.message);
     DeviceEventEmitter.emit('cancelLeave', {
      Signal: true
     });
     navigation.goBack();
    } else if (response.payload?.data?.status == false) {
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
 const selectOneFile = async () => {
  //Opening Document Picker for selection of one file
  try {
   const res = await DocumentPicker.pick({
    type: [DocumentPicker.types.allFiles]
   });
   //Printing the log realted to the file
   console.warn('res : ' + JSON.stringify(res));
   const url = res[0].uri;
   console.warn('URI', url);
   setFileUrl(url);
   //  SetSongName(res[0].name);
   console.warn('Type : ' + res[0].type);
  } catch (err) {
   //Handling any exception (If any)
   if (DocumentPicker.isCancel(err)) {
    //If user canceled the document selection
    showToast('Document Selection Cancel');
   } else {
    //For Unknown Error
    showToast('Unknown Error: ' + JSON.stringify(err));
    throw err;
   }
  }
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Application'} />
   {reviseLoading == true ? <Loader /> : null}
   <View style={Styles.container}>
    {/* <Text style={Styles.headingText}>{leaveType}</Text> */}
    <View style={Styles.mainView}>
     <ScrollView showsVerticalScrollIndicator={false}>
      <View style={Styles.editMainView}>
       <TouchableOpacity
        onPress={() => navigation?.navigate('EditLeave', { item: leaveData })}
        style={Styles.editBtn}>
        {/* <Text
         allowFontScaling={false}
         style={{
          color: Colors.black,
          fontFamily: FontFamily.firaRegular,
          fontSize: 15
         }}>
         Edit
        </Text> */}
        <Image
         style={{
          width: moderateScale(20),
          height: moderateScale(20),
          bottom: 1
         }}
         source={EDIT_ICON}
        />
       </TouchableOpacity>
      </View>
      <View style={Styles.profileView}>
       {leaveData?.photo == '' || leaveData?.photo == null ? (
        <Icon name="user" size={65} color={Colors.black} />
       ) : (
        <Image
         style={Styles.userView}
         //@ts-ignore
         source={{ uri: leaveData?.photo }}
        />
       )}
      </View>
      <View style={[Styles.textView, { top: 26, marginTop: '1%' }]}>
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
         {leaveData?.leaveType}
        </Text>
        {/* <SimpleLineIcons name="arrow-down" size={18} color={Colors.black} /> */}
       </TouchableOpacity>
       <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {Number(leaveData?.days).toFixed(0)}
         {''}
         {leaveData?.days > 1 ? ' Days' : ' Day'}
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
        <Text allowFontScaling={false} style={[Styles.dateText]}>
         Start Time
        </Text>
        <View style={{ alignSelf: 'flex-end' }}>
         <Text style={[Styles.dateText]}>End Time</Text>
        </View>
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

       {/* <View style={[Styles.totalBtn, { marginTop: '3%', marginLeft: '4%' }]}>
        <Text
         allowFontScaling={false}
         style={[Styles.totalText, { fontSize: 11 }]}>
         Total:- {leaveData?.time_hours}
        </Text>
       </View> */}
       <View style={[Styles.textView, { top: 25, marginTop: '1%' }]}>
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
          Total:- {leaveData?.time_hours ? leaveData?.time_hours : 'Time'}
         </Text>
        </View>
        <View style={[Styles.totalBtn]}>
         <Text
          allowFontScaling={false}
          style={[Styles.totalText, { fontSize: 11 }]}>
          {moment(leaveData?.created_at).format('YYYY-MM-DD')}
         </Text>
        </View>
       </View>
      </View>
      <Text
       allowFontScaling={false}
       style={{
        bottom: 10,
        color: Colors.black,
        fontFamily: FontFamily.firaRegular,
        fontSize: 15,
        marginLeft: '6%',
        top: '2%',
        marginTop: '2%'
       }}>
       Reason
      </Text>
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
      <PopUp
       visible={reviseVisible}
       isFile={true}
       selectFile={() => selectOneFile()}
       closeModal={() => reviseLeave()}
       cancelModal={() => setreviseVisible(!reviseVisible)}
       onChangeText={(text: any) => setreviseReason(text)}
       reason={reviseReason}
       loading={reviseLoading}
      />
      <View style={Styles.btnMainView}>
       {leaveData?.verified_status == 4 && leaveData?.status == 4 ? (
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
       ) : null}
       {leaveData?.verified_status == 4 ||
       leaveData?.status == 4 ? null : currentDate >
         moment(leaveData?.date_to).format(
          'YYYY-MM-DD'
         ) ? null : leaveData?.verified_status == 2 ? (
        <View style={Styles.btnMainView}>
         <TouchableOpacity
          onPress={() => reviseLeave()}
          style={[
           Styles.applyBtn,
           { backgroundColor: Colors.btnGreen, borderWidth: 0 }
          ]}>
          <Text allowFontScaling={false} style={Styles.applyText}>
           Revise
          </Text>
         </TouchableOpacity>
        </View>
       ) : (
        <View style={Styles.btnMainView}>
         <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={[Styles.applyBtn, { marginTop: 0 }]}>
          <Text allowFontScaling={false} style={Styles.applyText}>
           Cancel
          </Text>
         </TouchableOpacity>
        </View>
       )}
      </View>

      <View style={{ height: moderateScale(30) }} />
     </ScrollView>
    </View>
   </View>
  </SafeAreaView>
 );
}
