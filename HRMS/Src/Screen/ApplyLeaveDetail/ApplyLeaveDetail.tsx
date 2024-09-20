import React, { useEffect, useState } from 'react';
import {
 BackHandler,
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
import { applyUserLeave } from '../../Modules/applyUserLeave';
import { useDispatch, useSelector } from 'react-redux';
import { useAppSelector } from '../../store';
import { Dropdown } from 'react-native-element-dropdown';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import Loader from '../../Component/Loader';
export default function ApplyLeaveDetail(props: any) {
 const userData = useAppSelector((state) => state.dataStore.user);
 const [reason, setReason] = useState('');
 const [startTime, setStartTime] = useState('');
 const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
 const [isEndDatePicker, setisEndDatePicker] = useState(false);
 const [endTime, setEndTime] = useState('');
 console.warn(props?.route?.params?.item);
 const leaveData = props?.route?.params?.item;
 const [isStartTimeOpen, setStartTimeOpen] = useState(false);
 const [isEndTimeOpen, setEndTimeOpen] = useState(false);
 const [startDate, setstartDate] = useState('');
 const [endDate, SetEndDate] = useState('');
 const dispatch = useDispatch();
 const { loading } = useSelector((state: any) => state.applyUserLeave);
 const showStartTimePicker = () => {
  setStartTimeOpen(true);
 };
 const hideStartTimePicker = () => {
  setStartTimeOpen(false);
 };

 const data = [
  { label: 'Days', value: 1 },
  { label: 'Hours', value: 2 }
 ];
 const halfData = [
  { label: '1st Half', value: 1 },
  { label: '2nd Half', value: 2 },
  { label: 'Full Day', value: 3 }
 ];
 const [value, setValue] = useState<any>(null);
 const [timeValue, settimeValue] = useState<any>(
  leaveData?.leave_type == 'Casual Leave' ||
   leaveData?.leave_type == 'Maternity Leave' || (
    <View style={[Styles.btnMainView]}>
     <TouchableOpacity
      onPress={() => applyLeave()}
      //  disabled={
      //   timeValue == '' ||
      //   startDate == '' ||
      //   endDate == '' ||
      //   typeValue == '' ||
      //   reason == ''
      //    ? true
      //    : false
      //  }
      style={[
       Styles.applyBtn
       // {
       //  backgroundColor:
       //   timeValue == '' ||
       //   startDate == '' ||
       //   endDate == '' ||
       //   typeValue == '' ||
       //   reason == ''
       //    ? Colors?.white
       //    : Colors.btnGreen
       // }
      ]}>
      <Text
       allowFontScaling={false}
       style={[
        Styles.applyText
        //  {
        //   color:
        //    timeValue == '' ||
        //    startDate == '' ||
        //    endDate == '' ||
        //    typeValue == '' ||
        //    reason == ''
        //     ? Colors.black
        //     : Colors.white
        //  }
       ]}>
       Apply
      </Text>
     </TouchableOpacity>
    </View>
   )
   ? 'Days'
   : leaveData?.leave_type == 'Short Day Leave'
   ? 'Hours'
   : ''
 );
 const [typeValue, settypeValue] = useState('');
 const [halfValue, sethalfValue] = useState<any>(null);

 const [dayDifference, setdayDifference] = useState<any>('');

 useEffect(() => {
  switch (halfValue) {
   case 1:
   case 2:
    setdayDifference('0.5');
    break;
   case 3:
    setdayDifference('1');
    break;
   default:
    setdayDifference('');
  }
 }, [halfValue]);

 const [isFocus, setIsFocus] = useState(false);
 const [ishalfFocus, setIshalfFocus] = useState(false);
 const navigation = useNavigation();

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
   //  SetaudioFile(url);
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
 console.warn('leaveData', leaveData);
 const confirmStartTime = (time: any) => {
  leaveData?.leave_type == 'Short Day Leave'
   ? confirmShortDayTime(time)
   : confirmOtherTime(time);
 };
 const confirmOtherTime = (time: any) => {
  console.warn('A date has been picked: ', time);
  //   setStartTime(moment(time).format('h'));
  //   hideStartTimePicker();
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
   setStartTime(moment(time).format('HH:mm:ss '));
   hideStartTimePicker();
  }
 };
 const confirmShortDayTime = (time: any) => {
  console.warn('A date has been picked: ', time);

  const selectedTime = moment(time, 'HH:mm');
  const currentTime = moment();

  // Calculate the end time by adding 2 hours to the selected time
  const endTime = selectedTime.clone().add(2, 'hours');
  setdayDifference('2:00');
  // Check if the end time is in the future
  if (endTime.isBefore(currentTime)) {
   // Show an alert if the calculated end time is in the past
   showToast('Invalid Time, Please select a future time.');
  } else {
   setStartTime(moment(time).format('HH:mm:ss'));
   setEndTime(endTime.format('hh:mm:ss')); // Set the end time based on the calculated value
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
  //   setEndTime(moment(time).format('h'));
  // calculate total duration
  //   hideEndTimePicker();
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
   // hideEndTimePicker();
  } else if (startTime === '') {
   showToast('Select Start Time');
  } else if (
   (leaveData?.leave_type == 'Emergency Leave' && timeValue == 'Hours') ||
   (leaveData?.leave_type == 'Sick Leave' && timeValue == 'Hours')
  ) {
   const start = moment(startTime, 'HH:mm');
   const end = moment(time, 'HH:mm');
   console.warn('time 12333', start, end);
   // Calculate the difference
   const duration = moment.duration(end.diff(start));

   // Extract hours and minutes from the duration object
   let hours = duration.hours();
   let minutes = duration.minutes();

   // Handle negative durations (when end time is before start time)
   if (hours < 0) {
    hours = 24 + hours;
   }

   // Format the result as a string with leading zeros for single-digit minutes
   const formattedDuration = `${Math.abs(hours)}:${minutes
    .toString()
    .padStart(2, '0')}`;

   setdayDifference(formattedDuration);
   setEndTime(moment(time).format('HH:mm:ss')); // Ensure you use 24-hour format here

   console.warn(`Duration: ${formattedDuration}`);
   hideEndTimePicker();
  } else {
   setEndTime(moment(time).format('HH:mm:ss'));
   // calculate total duration
   hideEndTimePicker();
  }
 };
 const confirmTimeDuration = (time: any) => {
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
   showToast('Invalid Time, Please select a future time.');
  } else if (startTime === '') {
   showToast('Select Start Time');
  } else {
   // Set end time
   setEndTime(moment(time).format('HH:mm:ss'));

   // Calculate total duration (assuming startTime is in a compatible format)
   const start = moment(startTime, 'HH:mm:ss'); // Assuming startTime is stored in this format
   const end = moment(time, 'HH:mm:ss');

   // Calculate the difference
   const duration = moment.duration(end.diff(start));

   const hours = Math.floor(duration.asHours());
   const minutes = duration.minutes();
   setdayDifference(hours + ':' + minutes);
   console.log(`Duration: ${hours} hours and ${minutes} minutes`);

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
  //   Get the local offset in minutes
  const localOffset = moment().utcOffset();
  //    Apply the local offset to the UTC date to get the local date
  const localDate = utcDate.utcOffset(localOffset);
  //    Format the local date as per your requirement (e.g., 'YYYY-MM-DD')`
  const formattedLocalDate = localDate.format('YYYY-MM-DD');
  //    Now `formattedLocalDate` contains the date converted to the local time zone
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
 console.warn('12345', dayDifference);
 const handleConfirmEndDate = (date: any) => {
  console.warn('A date has been picked: ', date);

  // Convert the selected date to a moment object
  const endDateMoment = moment(date);

  // Calculate the difference in days between two dates
  const differenceInDays: any = endDateMoment.diff(startDate, 'days');

  console.warn('Difference in days:', differenceInDays);

  setdayDifference(differenceInDays == '0' || 0 ? 1 : differenceInDays + 1);
  SetEndDate(endDateMoment.format('YYYY-MM-DD')); // You can directly set the formatted date
  hideEndDatePicker();
 };

 const applyLeave = () => {
  let data: any = {
   leaveBalance: leaveData?.leave_balance,
   userId: userData?.data?.id,
   leaveType: leaveData?.id,
   dateFrom: startDate,
   dateTo:
    leaveData?.leave_type == 'Casual Leave'
     ? startDate
     : leaveData?.leave_type == 'Short Day Leave'
     ? startDate
     : leaveData?.leave_type == 'Maternity Leave'
     ? startDate
     : leaveData?.leave_type == 'Sick Leave'
     ? startDate
     : typeValue == '1st Half'
     ? startDate
     : typeValue == '2nd Half'
     ? startDate
     : leaveData?.leave_type == 'Emergency Leave' && typeValue == '1st Half'
     ? startDate
     : leaveData?.leave_type == 'Emergency Leave' && typeValue == '2nd Half'
     ? startDate
     : endDate,
   reason: reason,
   timeFrom: startTime,
   timeTo: endTime,
   days: leaveData?.leave_type == 'Casual Leave' ? '1' : dayDifference,
   timeHours: '',
   time: typeValue,
   paidUnpaid: leaveData?.paid_unpaid,
   createdAT: moment().format('hh:mm ')
  };
  dispatch<any>(applyUserLeave(data)).then(
   (response: {
    payload: { data: { status: boolean; message: string }; message: string };
   }) => {
    console.warn('res applyLeave api', response?.payload?.data);
    if (response.payload?.data.status == true) {
     showToast(response?.payload?.data?.message);
     navigation.goBack();
     //   saveData(response.payload?.data);
    } else if (response.payload?.data.status == false) {
     showToast(
      response?.payload?.data?.message
       ? response?.payload?.data?.message
       : 'Network error ,please try again later'
     );
    } else {
     showToast(
      response?.payload?.data?.message
       ? response?.payload?.data?.message
       : 'Network error ,please try again later'
     );
    }
   }
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Application'} />
   {loading == true ? <Loader /> : null}
   <View style={Styles.container}>
    {/* <Text style={Styles.headingText}>{leaveType}</Text> */}
    <View style={Styles.mainView}>
     <ScrollView showsVerticalScrollIndicator={false}>
      <View style={Styles.dateMainView}>
       <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {leaveData?.leave_type}
        </Text>
       </TouchableOpacity>

       {leaveData?.leave_type == 'Casual Leave' ||
       leaveData?.leave_type == 'Maternity Leave' ||
       leaveData?.leave_type == 'Planned Leave' ? (
        <View>
         <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           {timeValue}
          </Text>
         </TouchableOpacity>
        </View>
       ) : leaveData?.leave_type == 'Short Day Leave' ? (
        <View>
         <TouchableOpacity disabled={true} style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           {timeValue}
          </Text>
         </TouchableOpacity>
        </View>
       ) : (
        <Dropdown
         style={[Styles.dropdown]}
         placeholderStyle={Styles.placeholderStyle}
         selectedTextStyle={Styles.selectedTextStyle}
         inputSearchStyle={Styles.inputSearchStyle}
         iconStyle={Styles.iconStyle}
         data={data}
         maxHeight={300}
         labelField="label"
         valueField="value"
         placeholder={!isFocus ? 'Select' : '...'}
         value={value}
         onFocus={() => setIsFocus(true)}
         onBlur={() => setIsFocus(false)}
         onChange={(item) => {
          setValue(item.value);
          settimeValue(item?.label);
          setIsFocus(false);
         }}
        />
       )}
      </View>
      {timeValue == 'Days' ? (
       <Dropdown
        style={[Styles.dropdown, { marginTop: '5%', marginLeft: '4%' }]}
        placeholderStyle={[Styles.placeholderStyle, { fontSize: 14 }]}
        selectedTextStyle={Styles.selectedTextStyle}
        inputSearchStyle={Styles.inputSearchStyle}
        iconStyle={Styles.iconStyle}
        data={halfData}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!ishalfFocus ? 'Absent For' : '...'}
        value={halfValue}
        onFocus={() => setIshalfFocus(true)}
        onBlur={() => setIshalfFocus(false)}
        onChange={(item) => {
         sethalfValue(item.value);
         settypeValue(item?.label);
         setIshalfFocus(false);
        }}
       />
      ) : leaveData?.leave_type == 'Planned Leave' ? (
       <TouchableOpacity
        disabled={true}
        onPress={() => showEndDatePicker()}
        style={[Styles.startDateBtn, { marginLeft: '3%', marginTop: '5%' }]}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         {'Full Day'}
        </Text>
        {/* <Image style={Styles.dateIcon} source={DATE_ICON} /> */}
       </TouchableOpacity>
      ) : null}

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
       {leaveData?.leave_type == 'Casual Leave' ? (
        <TouchableOpacity
         disabled={true}
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startDate == '' ? 'Date To' : startDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : leaveData?.leave_type == 'Emergency Leave' &&
         timeValue == 'Hours' ? (
        <TouchableOpacity
         disabled={true}
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startDate == '' ? 'Date To' : startDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : typeValue == '1st Half' ||
         (typeValue == '2nd Half' &&
          leaveData?.leave_type == 'Emergency Leave') ? (
        <TouchableOpacity
         disabled={true}
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startDate == '' ? 'Date To' : startDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : typeValue == '1st Half' ||
         (typeValue == '2nd Half' && leaveData?.leave_type == 'Sick Leave') ||
         (leaveData?.leave_type == 'Sick Leave' && timeValue == 'Hours') ? (
        <TouchableOpacity
         disabled={true}
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startDate == '' ? 'Date To' : startDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : leaveData?.leave_type == 'Short Day Leave' ? (
        <TouchableOpacity
         disabled={true}
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startDate == '' ? 'Date To' : startDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : leaveData?.leave_type == 'Emergency Leave' ? (
        <TouchableOpacity
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {endDate == '' ? 'Date To' : endDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : (
        <TouchableOpacity
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {endDate == '' ? 'Date To' : endDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       )}
      </View>

      <View>
       <View style={Styles.dateMainView}>
        <DateTimePickerModal
         isVisible={isStartTimeOpen}
         mode="time"
         locale={'en_GB'}
         is24Hour={true}
         onConfirm={confirmStartTime}
         onCancel={hideStartTimePicker}
        />
        {timeValue == 'Hours' && (
         <TouchableOpacity
          onPress={() => showStartTimePicker()}
          style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           {startTime == '' ? ' Start Time' : startTime}
          </Text>
          <Image style={Styles.dateIcon} source={CLOCK} />
         </TouchableOpacity>
        )}
        <DateTimePickerModal
         locale={'en_GB'}
         is24Hour={true}
         isVisible={isEndTimeOpen}
         mode="time"
         onConfirm={confirmEndTime}
         onCancel={hideEndTimePicker}
        />
        {timeValue == 'Hours' && (
         <TouchableOpacity
          disabled={leaveData?.leave_type == 'Short Day Leave' ? true : false}
          onPress={() => showEndTimePicker()}
          style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           {endTime == '' ? 'End Time' : endTime}
          </Text>
          <Image style={Styles.dateIcon} source={CLOCK} />
         </TouchableOpacity>
        )}
       </View>
       <View style={[Styles.dateMainView, { marginTop: '-1%' }]}>
        <View
         style={[
          Styles.totalBtn,
          { marginTop: timeValue == 'Hours' ? '7%' : 0 }
         ]}>
         {leaveData?.leave_type == 'Casual Leave' ? (
          <Text
           allowFontScaling={false}
           style={[
            Styles.totalText,
            { fontSize: 14, right: moderateScale(12) }
           ]}>
           {'1 Day'}
          </Text>
         ) : typeValue == '1st Half' ||
           (typeValue == '2nd Half' &&
            leaveData?.leave_type == 'Emergency leave') ? (
          <Text
           allowFontScaling={false}
           style={[
            Styles.totalText,
            { fontSize: 14, right: moderateScale(12) }
           ]}>
           {'0.5 Day'}
          </Text>
         ) : leaveData?.leave_type == 'Short Day Leave' ? (
          <Text
           allowFontScaling={false}
           style={[
            Styles.totalText,
            { fontSize: 14, right: moderateScale(12) }
           ]}>
           {dayDifference + ' ' + 'Hrs'}
          </Text>
         ) : (leaveData?.leave_type == 'Emergency Leave' &&
            timeValue == 'Hours') ||
           (leaveData?.leave_type == 'Sick Leave' && timeValue == 'Hours') ? (
          <Text
           allowFontScaling={false}
           style={[
            Styles.totalText,
            { fontSize: 14, right: moderateScale(12) }
           ]}>
           {dayDifference + ' ' + 'Hrs'}
          </Text>
         ) : (
          <Text
           allowFontScaling={false}
           style={[
            Styles.totalText,
            { fontSize: 14, right: moderateScale(12) }
           ]}>
           {dayDifference == '' ? 'Total Days' : dayDifference + ' ' + 'Day'}
          </Text>
         )}
        </View>
        <TouchableOpacity
         onPress={() => selectOneFile()}
         style={[
          Styles.totalBtn,
          { marginTop: timeValue == 'Hours' ? '7%' : 0 }
         ]}>
         <Text
          allowFontScaling={false}
          style={[
           Styles.totalText,
           { fontSize: 14, right: moderateScale(12) }
          ]}>
          Choose File
         </Text>
        </TouchableOpacity>
       </View>
      </View>

      <View style={[Styles.reasonView]}>
       <TextInput
        allowFontScaling={false}
        placeholder="Reason"
        placeholderTextColor={Colors.black}
        multiline={true}
        style={Styles.reasonInput}
        onChangeText={(text: any) => setReason(text)}
       />
      </View>

      {timeValue == 'Hours' ? (
       <View style={[Styles.btnMainView]}>
        <TouchableOpacity
         onPress={() => applyLeave()}
         // disabled={
         //  timeValue == '' ||
         //  startTime == '' ||
         //  endTime == '' ||
         //  startDate == '' ||
         //  endDate == '' ||
         //  reason == ''
         //   ? true
         //   : false
         // }
         style={[
          Styles.applyBtn
          //  {
          //   backgroundColor:
          //    timeValue == '' ||
          //    startTime == '' ||
          //    endTime == '' ||
          //    startDate == '' ||
          //    endDate == '' ||
          //    typeValue == '' ||
          //    reason == ''
          //     ? Colors?.white
          //     : Colors.btnGreen
          //  }
         ]}>
         <Text
          allowFontScaling={false}
          style={[
           Styles.applyText
           //   {
           //    color:
           //     timeValue == '' ||
           //     startDate == '' ||
           //     endDate == '' ||
           //     startDate == '' ||
           //     endDate == '' ||
           //     typeValue == '' ||
           //     reason == ''
           //      ? Colors.black
           //      : Colors.white
           //   }
          ]}>
          Apply
         </Text>
        </TouchableOpacity>
       </View>
      ) : (
       <View style={[Styles.btnMainView]}>
        <TouchableOpacity
         onPress={() => applyLeave()}
         //  disabled={
         //   timeValue == '' ||
         //   startDate == '' ||
         //   endDate == '' ||
         //   typeValue == '' ||
         //   reason == ''
         //    ? true
         //    : false
         //  }
         style={[
          Styles.applyBtn
          // {
          //  backgroundColor:
          //   timeValue == '' ||
          //   startDate == '' ||
          //   endDate == '' ||
          //   typeValue == '' ||
          //   reason == ''
          //    ? Colors?.white
          //    : Colors.btnGreen
          // }
         ]}>
         <Text
          allowFontScaling={false}
          style={[
           Styles.applyText
           //  {
           //   color:
           //    timeValue == '' ||
           //    startDate == '' ||
           //    endDate == '' ||
           //    typeValue == '' ||
           //    reason == ''
           //     ? Colors.black
           //     : Colors.white
           //  }
          ]}>
          Apply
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
