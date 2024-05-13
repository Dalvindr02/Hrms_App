import React, { useState } from 'react';
import {
 Image,
 SafeAreaView,
 ScrollView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Colors from '../../Constants/Colors';
import { CLOCK, DATE_ICON } from '../../Constants/Icons';
import { TextInput } from 'react-native-gesture-handler';
import Styles from './Styles';
import moment from 'moment';
import { showToast } from '../../Component/ShowMessages';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { applyUserLeave } from '../../Modules/applyUserLeave';
import { useSelector, useDispatch } from 'react-redux';
import { useAppSelector } from '../../store';

export default function ApplyLeaveDetail(props: any) {
 const userData = useAppSelector((state) => state.dataStore.user);
 const [reason, setReason] = useState('');
 const [startTime, setStartTime] = useState('');
 const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
 const [isEndDatePicker, setisEndDatePicker] = useState(false);
 const [dayDifference, setdayDifference] = useState('');
 const [endTime, setEndTime] = useState('');
 console.warn(props.route.params.item);
 const leaveData = props?.route?.params?.item;
 const [isStartTimeOpen, setStartTimeOpen] = useState(false);
 const [isEndTimeOpen, setEndTimeOpen] = useState(false);
 const [startDate, setstartDate] = useState('');
 const [endDate, SetEndDate] = useState('');
 const dispatch = useDispatch();
 const showStartTimePicker = () => {
  setStartTimeOpen(true);
 };
 const hideStartTimePicker = () => {
  setStartTimeOpen(false);
 };
 const confirmStartTime = (time: any) => {
  console.warn('A date has been picked: ', time);
  setStartTime(moment(time).format('h'));
  hideStartTimePicker();
  //   const selectedTime = moment(time, 'HH:mm');
  //   const currentTime = moment();
  //   // Clone the current time and set the selected time
  //   const selectedDateTime = currentTime.clone().set({
  //    hour: selectedTime.hour(),
  //    minute: selectedTime.minute()
  //   });

  //   if (selectedDateTime.isBefore(currentTime)) {
  //    // Show an alert if the selected time is earlier than the current time
  //    showToast('Invalid Time,Please select a future time.');

  //    hideStartTimePicker();
  //   } else {
  //    setStartTime(moment(time).format('h'));
  //    hideStartTimePicker();
  //   }
 };
 const showEndTimePicker = () => {
  if (startTime == '') {
   showToast('Select Start Time First');
  } else {
   setEndTimeOpen(true);
  }
 };
 const hideEndTimePicker = () => {
  setEndTimeOpen(false);
 };
 const confirmEndTime = (time: any) => {
  console.warn('A date has been picked: ', time);
  setEndTime(moment(time).format('h'));
  // calculate total duration
  hideEndTimePicker();
  //   const selectedTime = moment(time, 'HH:mm');
  //   const currentTime = moment();
  //   // Clone the current time and set the selected time
  //   const selectedDateTime = currentTime.clone().set({
  //    hour: selectedTime.hour(),
  //    minute: selectedTime.minute()
  //   });

  //   if (selectedDateTime.isBefore(currentTime)) {
  //    // Show an alert if the selected time is earlier than the current time
  //    showToast('Invalid Time,Please select a future time.');
  //    hideEndTimePicker();
  //   } else if (startTime === '') {
  //    showToast('Select Start Time');
  //   } else {
  //    setEndTime(moment(time).format('h'));
  //    // calculate total duration
  //    hideEndTimePicker();
  //   }
 };
 const showDatePicker = () => {
  setDatePickerVisibility(true);
 };

 const hideDatePicker = () => {
  setDatePickerVisibility(false);
 };

 const handleConfirm = (date: any) => {
  console.warn('A date has been picked: ', date);
  //   let myDate = moment(date).format('YYYY-MM-DD');
  const utcDate = moment.utc(date);
  // Get the local offset in minutes
  const localOffset = moment().utcOffset();
  // Apply the local offset to the UTC date to get the local date
  const localDate = utcDate.utcOffset(localOffset);
  // Format the local date as per your requirement (e.g., 'YYYY-MM-DD')
  const formattedLocalDate = localDate.format('YYYY-MM-DD');
  // Now `formattedLocalDate` contains the date converted to the local time zone
  console.log('Local Date:', formattedLocalDate);
  setstartDate(formattedLocalDate);
  hideDatePicker();
 };

 const showEndDatePicker = () => {
  setisEndDatePicker(true);
 };

 const hideEndDatePicker = () => {
  setisEndDatePicker(false);
 };

 const handleConfirmEndDate = (date: any) => {
  console.warn('A date has been picked: ', date);

  // Convert the selected date to a moment object
  const endDateMoment = moment(date);

  // Calculate the difference in days between two dates
  const differenceInDays: any = endDateMoment.diff(startDate, 'days');

  console.warn('Difference in days:', differenceInDays);

  setdayDifference(differenceInDays);
  SetEndDate(endDateMoment.format('YYYY-MM-DD')); // You can directly set the formatted date
  hideEndDatePicker();
 };

 const applyLeave = () => {
  let data: any = {
   id: leaveData?.id,
   userId: userData?.data?.id,
   leaveType: leaveData?.id,
   dateFrom: startDate,
   dateTo: endDate,
   reason: reason,
   timeFrom: startTime,
   timeTo: endTime,
   days: dayDifference
  };
  dispatch<any>(applyUserLeave(data)).then(
   (response: { payload: { data: { status: boolean }; message: string } }) => {
    console.warn('res applyLeave api', response?.payload);
    // if (response.payload?.data.status == true) {
    //  showToast('Login successfully');
    //  navigation.navigate('MainTab');
    //  saveData(response.payload?.data);
    // } else if (response.payload?.data.status == false) {
    //  showToast('Invalid Credentials');
    // } else {
    //  showToast(
    //   response?.payload?.message
    //    ? response?.payload?.message
    //    : 'Network error ,please try again later'
    //  );
    // }
   }
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Application'} />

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
        <Text
         allowFontScaling={false}
         style={[Styles.dateText, { fontSize: 13 }]}>
         Days
        </Text>
        <SimpleLineIcons name="arrow-down" size={18} color={Colors.black} />
       </TouchableOpacity>
      </View>
      <View style={Styles.dateMainView}>
       <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        minimumDate={new Date()}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
       />
       <TouchableOpacity
        onPress={() => showDatePicker()}
        style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {startDate == '' ? 'Date From' : startDate}
        </Text>
        <Image style={Styles.dateIcon} source={DATE_ICON} />
       </TouchableOpacity>
       <DateTimePickerModal
        isVisible={isEndDatePicker}
        mode="date"
        minimumDate={new Date()}
        onConfirm={handleConfirmEndDate}
        onCancel={hideEndDatePicker}
       />
       <TouchableOpacity
        onPress={() => showEndDatePicker()}
        style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {endDate == '' ? 'Date To' : endDate}
        </Text>
        <Image style={Styles.dateIcon} source={DATE_ICON} />
       </TouchableOpacity>
      </View>
      <View>
       <View style={Styles.dateMainView}>
        <DateTimePickerModal
         isVisible={isStartTimeOpen}
         mode="time"
         onConfirm={confirmStartTime}
         onCancel={hideStartTimePicker}
        />
        <TouchableOpacity
         onPress={() => showStartTimePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startTime == '' ? ' Start Time' : startTime}
         </Text>
         <Image style={Styles.dateIcon} source={CLOCK} />
        </TouchableOpacity>
        <DateTimePickerModal
         isVisible={isEndTimeOpen}
         mode="time"
         onConfirm={confirmEndTime}
         onCancel={hideEndTimePicker}
        />
        <TouchableOpacity
         onPress={() => showEndTimePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {endTime == '' ? ' End Time' : endTime}
         </Text>
         <Image style={Styles.dateIcon} source={CLOCK} />
        </TouchableOpacity>
       </View>
       <View style={[Styles.totalBtn, { marginLeft: '4%', marginTop: '7%' }]}>
        <Text
         allowFontScaling={false}
         style={[Styles.totalText, { fontSize: 14, right: moderateScale(12) }]}>
         {dayDifference == '' ? 'Total Days' : dayDifference + ' ' + 'Day'}
        </Text>
       </View>
      </View>

      <View style={Styles.reasonView}>
       <TextInput
        allowFontScaling={false}
        placeholder="Reason"
        placeholderTextColor={Colors.black}
        multiline={true}
        style={Styles.reasonInput}
        onChangeText={(text: any) => setReason(text)}
       />
      </View>

      <View style={Styles.btnMainView}>
       <TouchableOpacity onPress={() => applyLeave()} style={Styles.applyBtn}>
        <Text allowFontScaling={false} style={Styles.applyText}>
         Apply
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
