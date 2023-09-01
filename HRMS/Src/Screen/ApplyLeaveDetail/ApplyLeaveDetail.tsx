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
import { DATE_ICON } from '../../Constants/Icons';
import Feather from 'react-native-vector-icons/Feather';
import { TextInput } from 'react-native-gesture-handler';
import Styles from './Styles';
import moment from 'moment';
import { showToast } from '../../Component/ShowMessages';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
export default function ApplyLeaveDetail(props: any) {
 const [isStatus, SetisStatus] = useState(0);
 const [toggleValue, setToggleValue] = useState(0);
 const [isCombo, setisCombo] = useState(false);
 const [startTime, setStartTime] = useState('');
 const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
 const [isEndDatePicker, setisEndDatePicker] = useState(false);
 const [dayDifference, setdayDifference] = useState('');

 const [endTime, setEndTime] = useState('');
 const [totalDuration, settotalDuration] = useState('');
 console.warn(props.route.params.item);
 const leaveType = props.route.params?.item.title;
 const [isStartTimeOpen, setStartTimeOpen] = useState(false);
 const [isEndTimeOpen, setEndTimeOpen] = useState(false);
 const [startDate, setstartDate] = useState('');
 const [endDate, SetEndDate] = useState('');

 const showStartTimePicker = () => {
  setStartTimeOpen(true);
 };
 const hideStartTimePicker = () => {
  setStartTimeOpen(false);
 };
 const confirmStartTime = (time: any) => {
  console.warn('A date has been picked: ', time);

  const selectedTime = moment(time, 'HH:mm');
  const currentTime = moment();

  // Clone the current time and set the selected time
  const selectedDateTime = currentTime.clone().set({
   hour: selectedTime.hour(),
   minute: selectedTime.minute()
  });

  if (selectedDateTime.isBefore(currentTime)) {
   // Show an alert if the selected time is earlier than the current time
   showToast('Invalid Time,Please select a future time.');

   hideStartTimePicker();
  } else {
   var offset = moment().utcOffset();
   var localText = moment.utc(time).utcOffset(offset).format('HH:mm ');
   setStartTime(localText);
   hideStartTimePicker();
  }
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
  const selectedTime = moment(time, 'HH:mm');
  const currentTime = moment();

  // Clone the current time and set the selected time
  const selectedDateTime = currentTime.clone().set({
   hour: selectedTime.hour(),
   minute: selectedTime.minute()
  });

  if (selectedDateTime.isBefore(currentTime)) {
   // Show an alert if the selected time is earlier than the current time
   showToast('Invalid Time,Please select a future time.');
   hideEndTimePicker();
  } else if (startTime === '') {
   showToast('Select Start Time');
  } else {
   var offset = moment().utcOffset();
   var myTime = moment.utc(time).utcOffset(offset).format('HH:mm ');
   const myStartTime = moment.utc(startTime, 'HH:mm').utcOffset(offset);
   const myEndTime = moment.utc(myTime, 'HH:mm').utcOffset(offset);
   setEndTime(myTime);

   // calculate total duration
   const duration = moment.duration(myEndTime.diff(myStartTime));
   // duration in hours
   const hours = parseInt(duration.asHours() as any);
   // duration in minutes
   const minutes = parseInt(duration.asMinutes() as any) % 60;
   console.warn(hours + ' hour and ' + minutes + ' minutes.');
   settotalDuration(hours + ' hour and ' + minutes + ' minutes.');
   hideEndTimePicker();
  }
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
  //   let myDate = moment(date).format('YYYY-MM-DD');
  //   setDate(myDate);
  //   hideDatePicker();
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
 return (
  <SafeAreaView style={Styles.container}>
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.container}>
     <TopHeader />
     <Text style={Styles.headingText}>{leaveType}</Text>
     <View style={Styles.mainView}>
      <View style={Styles.btnView}>
       <TouchableOpacity
        onPress={() => SetisStatus(0)}
        style={[
         Styles.leaveBtn,
         { backgroundColor: isStatus == 0 ? Colors.black : 'transparent' }
        ]}>
        <Text
         allowFontScaling={false}
         style={[
          Styles.leaveBtnText,
          {
           color: isStatus == 0 ? Colors.white : Colors.black
          }
         ]}>
         UnPaid
        </Text>
       </TouchableOpacity>
       <TouchableOpacity
        onPress={() => SetisStatus(1)}
        style={[
         Styles.leaveBtn,
         { backgroundColor: isStatus == 1 ? Colors.black : 'transparent' }
        ]}>
        <Text
         allowFontScaling={false}
         style={[
          Styles.leaveBtnText,
          {
           color: isStatus == 1 ? Colors.white : Colors.black
          }
         ]}>
         Paid
        </Text>
       </TouchableOpacity>
      </View>
      <View style={Styles.dateMainView}>
       <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
       />
       <TouchableOpacity
        onPress={() => showDatePicker()}
        style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {startDate == '' ? 'Date' : startDate}
        </Text>
        <Image style={Styles.dateIcon} source={DATE_ICON} />
       </TouchableOpacity>
       <DateTimePickerModal
        isVisible={isEndDatePicker}
        mode="date"
        onConfirm={handleConfirmEndDate}
        onCancel={hideEndDatePicker}
       />
       <TouchableOpacity
        onPress={() => showEndDatePicker()}
        style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {endDate == '' ? 'Date' : endDate}
        </Text>
        <Image style={Styles.dateIcon} source={DATE_ICON} />
       </TouchableOpacity>
      </View>
      {leaveType == 'Short Leave' ? (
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
         </TouchableOpacity>
        </View>
        <View style={[Styles.totalBtn, { marginLeft: '4%', marginTop: '7%' }]}>
         <Text
          allowFontScaling={false}
          style={[Styles.totalText, { fontSize: 11 }]}>
          {totalDuration == '' ? 'Total Hours' : totalDuration}
         </Text>
        </View>
       </View>
      ) : null}
      {leaveType !== 'Short Leave' ? (
       <View style={Styles.typeDaysView}>
        <TouchableOpacity style={Styles.typeBtn}>
         <Text allowFontScaling={false} style={Styles.typeText}>
          Type
         </Text>
         <Feather name="chevron-down" size={29} color={Colors.black} />
        </TouchableOpacity>
        <View style={Styles.totalBtn}>
         <Text allowFontScaling={false} style={Styles.totalText}>
          {dayDifference == '' ? '  Total Days' : 'Total Days  '}
          {dayDifference}
         </Text>
        </View>
       </View>
      ) : null}
      {isCombo == true ? (
       <View>
        <Text style={Styles.sickText}>Sick Leave</Text>
        <View style={[Styles.dateMainView, { marginTop: 0 }]}>
         <TouchableOpacity style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           Date
          </Text>
          <Image style={Styles.dateIcon} source={DATE_ICON} />
         </TouchableOpacity>
         <TouchableOpacity style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           Date
          </Text>
          <Image style={Styles.dateIcon} source={DATE_ICON} />
         </TouchableOpacity>
        </View>
        <View style={Styles.typeDaysView}>
         <TouchableOpacity style={Styles.typeBtn}>
          <Text allowFontScaling={false} style={Styles.typeText}>
           Type
          </Text>
          <Feather name="chevron-down" size={29} color={Colors.black} />
         </TouchableOpacity>
         <View style={Styles.totalBtn}>
          <Text allowFontScaling={false} style={Styles.totalText}>
           Total Days
          </Text>
         </View>
        </View>
       </View>
      ) : null}
      <View style={Styles.reasonView}>
       <TextInput
        allowFontScaling={false}
        placeholder="Reason"
        placeholderTextColor={Colors.black}
        multiline={true}
        style={Styles.reasonInput}
       />
      </View>
      {leaveType !== 'Short Leave' ? (
       <View>
        <Text allowFontScaling={false} style={Styles.adjustText}>
         Adjust Your EL
        </Text>
        <View style={Styles.toggleView}>
         <TouchableOpacity
          onPress={() => setToggleValue(0)}
          style={[
           Styles.toggleBtn,
           {
            backgroundColor: toggleValue == 0 ? Colors.black : 'transparent'
           }
          ]}>
          <Text
           allowFontScaling={false}
           style={[
            Styles.toggleText,
            {
             color: toggleValue == 0 ? Colors.white : Colors.black
            }
           ]}>
           No
          </Text>
         </TouchableOpacity>
         <TouchableOpacity
          onPress={() => setToggleValue(1)}
          style={[
           Styles.toggleBtn,
           {
            backgroundColor: toggleValue == 1 ? Colors.green : 'transparent'
           }
          ]}>
          <Text
           allowFontScaling={false}
           style={[
            Styles.toggleText,
            {
             color: toggleValue == 1 ? Colors.white : Colors.black
            }
           ]}>
           Yes
          </Text>
         </TouchableOpacity>
        </View>
       </View>
      ) : null}
      <View style={Styles.btnMainView}>
       {leaveType == 'Casual Leave' || leaveType == 'Sick Leave' ? (
        <TouchableOpacity
         onPress={() => setisCombo(!isCombo)}
         style={[Styles.applyBtn, { backgroundColor: Colors.black }]}>
         <Text allowFontScaling={false} style={Styles.applyText}>
          {isCombo == true ? 'Cancel' : 'Combo'}
         </Text>
        </TouchableOpacity>
       ) : null}
       <TouchableOpacity style={Styles.applyBtn}>
        <Text allowFontScaling={false} style={Styles.applyText}>
         Apply
        </Text>
       </TouchableOpacity>
      </View>
      <View style={{ height: moderateScale(30) }} />
     </View>
    </View>
    <View style={{ height: moderateScale(50) }} />
   </ScrollView>
  </SafeAreaView>
 );
}
