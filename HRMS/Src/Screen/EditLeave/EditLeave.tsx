import React, { useEffect, useState } from 'react';
import {
 Alert,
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
import { CLOCK, DATE_ICON, FILE_ICON } from '../../Constants/Icons';
import { TextInput } from 'react-native-gesture-handler';
import Styles from './Styles';
import moment from 'moment';
import { showToast } from '../../Component/ShowMessages';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useDispatch, useSelector } from 'react-redux';
import { useAppSelector } from '../../store';
import { Dropdown } from 'react-native-element-dropdown';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import Loader from '../../Component/Loader';
import FontFamily from '../../Constants/FontFamily';
import { getApplyLeaveList } from '../../Modules/getApplyLeaveList';
import Icon from 'react-native-vector-icons/FontAwesome5';
import SelectDropdown from 'react-native-select-dropdown';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
export default function EditLeave(props: any) {
 console.warn(props?.route?.params?.item);
 const leaveData = props?.route?.params?.item;
 const userData = useAppSelector((state) => state.dataStore.user);
 const [reason, setReason] = useState(
  leaveData?.reason ? leaveData?.reason : ''
 );
 const [startTime, setStartTime] = useState(
  leaveData?.from_time ? leaveData?.from_time : ''
 );
 const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
 const [isEndDatePicker, setisEndDatePicker] = useState(false);
 const [endTime, setEndTime] = useState(
  leaveData?.to_time ? leaveData?.to_time : ''
 );
 const [isStartTimeOpen, setStartTimeOpen] = useState(false);
 const [isEndTimeOpen, setEndTimeOpen] = useState(false);
 const [startDate, setstartDate] = useState(
  leaveData?.date_from ? leaveData?.date_from : ''
 );
 const [endDate, SetEndDate] = useState(
  leaveData?.date_to ? leaveData?.date_to : ''
 );
 const dispatch = useDispatch();
 const { loading } = useSelector((state: any) => state.applyUserLeave);
 const showStartTimePicker = () => {
  setStartTimeOpen(true);
 };
 const hideStartTimePicker = () => {
  setStartTimeOpen(false);
 };

 const data = [
  { title: 'Days', value: 1 },
  { title: 'Hours', value: 2 }
 ];
 const halfData = [
  { title: '1st Half', value: 1 },
  { title: '2nd Half', value: 2 },
  { title: 'Full Day', value: 3 }
 ];
 const [value, setValue] = useState<any>(null);
 const [timeValue, settimeValue] = useState<any>('');
 const [typeValue, settypeValue] = useState('');
 const [halfValue, sethalfValue] = useState<any>(null);
 const [dayDifference, setdayDifference] = useState<any>(
  leaveData?.time_hours ? leaveData?.time_hours : ''
 );

 const navigation = useNavigation<any>();
 const [leavTypes, setLeavesType] = useState<any>([]);
 const [leaveArr, setleaveArr] = useState([]);
 const getUserLeaveTypes = () => {
  //@ts-ignore
  dispatch<any>(getApplyLeaveList()).then((response: any) => {
   console.warn('apply list data', response?.payload?.data?.leave_type);
   setleaveArr(response?.payload?.data?.leave_type);
   const leaveTypes = response?.payload?.data?.leave_type.map((item?: any) => {
    return {
     title: item?.leave_type,
     value: item?.id
    };
    // return {
    //  label: item?.leave_type,
    //  value: item?.id
    // };
   });
   console.warn('picker 123 jg ', leaveTypes);
   setLeavesType(leaveTypes);
   return leaveTypes;
  });
 };
 useEffect(() => {
  getUserLeaveTypes();
 }, []);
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
    // Return false to keep default back navigations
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
 console.warn('leaveData 123', leaveData);
 const confirmStartTime = (time: any) => {
  const curentDate = moment().format('YYYY-MM-DD');

  if (startDate > curentDate) {
   confirmFutureTime(time);
  } else {
   confirmOtherTime(time);
  }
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
 const confirmFutureTime = (time: any) => {
  console.warn('A date has been picked: ', time);
  //   setStartTime(moment(time).format('h'));
  //   hideStartTimePicker();

  setStartTime(moment(time).format('HH:mm:ss '));
  hideStartTimePicker();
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

 const confirmFutureEndTime = (time: any) => {
  console.warn('A date has been picked: ', time);

  if (startTime === '') {
   showToast('Select Start Time');
  } else {
   setEndTime(moment(time).format('HH:mm:ss'));
   // calculate total duration
   hideEndTimePicker();
  }
 };
 const confirmCurrentEntTime = (time: any) => {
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
  } else if (timeValue == 'Hours') {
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
 const confirmEndTime = (time: any) => {
  const curentDate = moment().format('YYYY-MM-DD');

  if (startDate > curentDate) {
   confirmFutureEndTime(time);
  } else {
   confirmCurrentEntTime(time);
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

 //  const applyLeave = () => {
 //   let data: any = {
 //    leaveBalance: leaveData?.leave_balance,
 //    userId: userData?.data?.id,
 //    leaveType: leaveData?.id,
 //    dateFrom: startDate,
 //    dateTo:
 //     leaveData?.leave_type == 'Emergency Leave' && typeValue == '1st Half'
 //      ? startDate
 //      : leaveData?.leave_type == 'Emergency Leave' && typeValue == '2nd Half'
 //      ? startDate
 //      : endDate,
 //    reason: reason,
 //    timeFrom: startTime,
 //    timeTo: endTime,
 //    days: leaveData?.leave_type == 'Casual Leave' ? '1' : dayDifference,
 //    timeHours: '',
 //    time: typeValue,
 //    paidUnpaid: leaveData?.paid_unpaid,
 //    createdAT: moment().format('hh:mm ')
 //   };
 //   dispatch<any>(applyUserLeave(data)).then(
 //    (response: {
 //     payload: { data: { status: boolean; message: string }; message: string };
 //    }) => {
 //     console.warn('res applyLeave api', response?.payload?.data);
 //     if (response.payload?.data.status == true) {
 //      showToast(response?.payload?.data?.message);
 //      navigation.goBack();
 //      //   saveData(response.payload?.data);
 //     } else if (response.payload?.data.status == false) {
 //      showToast(
 //       response?.payload?.data?.message
 //        ? response?.payload?.data?.message
 //        : 'Network error ,please try again later'
 //      );
 //     } else {
 //      showToast(
 //       response?.payload?.data?.message
 //        ? response?.payload?.data?.message
 //        : 'Network error ,please try again later'
 //      );
 //     }
 //    }
 //   );
 //  };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={leaveData?.leave_type} />
   {loading == true ? <Loader /> : null}
   <View style={Styles.container}>
    {/* <Text style={Styles.headingText}>{leaveType}</Text> */}
    <View style={Styles.mainView}>
     <ScrollView showsVerticalScrollIndicator={false}>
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
      <View style={Styles.dateMainView}>
       <SelectDropdown
        data={leavTypes}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         const filteredData = leaveArr?.filter(
          (el: { id: number; label: string }) => el?.id == selectedItem?.value
         );
         console.warn('filtered data', filteredData);
         selectedItem?.title == 'Maternity Leave'
          ? navigation?.navigate('MaternityLeave', {
             item: filteredData[0]
            })
          : selectedItem?.title == 'Emergency Leave'
          ? navigation?.navigate('EmergencyLeave', {
             item: filteredData[0]
            })
          : selectedItem?.title == 'Casual Leave'
          ? navigation?.navigate('CasualLeave', {
             item: filteredData[0]
            })
          : selectedItem?.title == 'Planned Leave'
          ? navigation.navigate('PlannedLeave', {
             item: filteredData[0]
            })
          : selectedItem?.title == 'Sick Leave'
          ? navigation?.navigate('SickLeave', {
             item: filteredData[0]
            })
          : selectedItem?.title == 'Short Day Leave'
          ? navigation?.navigate('ShortDayLeave', {
             item: filteredData[0]
            })
          : null;
        }}
        defaultValue={leaveData?.leaveType}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View
           style={[
            Styles.dropdown,
            {
             width: moderateScale(143),
             height: moderateScale(45),
             justifyContent: 'center',
             alignItems: 'center'
            }
           ]}>
           <Text style={Styles.dropdownButtonTxtStyle}>
            {(selectedItem && selectedItem.title) || leaveData?.leaveType}
           </Text>
           <MaterialCommunityIcons
            name={isOpened ? 'chevron-up' : 'chevron-down'}
            style={Styles.dropdownButtonArrowStyle}
           />
          </View>
         );
        }}
        renderItem={(item, index, isSelected) => {
         return (
          <View
           style={{
            ...Styles.dropdownItemStyle,
            ...(isSelected && { backgroundColor: Colors.gray })
           }}>
           <Text style={Styles.dropdownItemTxtStyle}>{item.title}</Text>
          </View>
         );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={Styles.dropdownMenuStyle}
       />
       <SelectDropdown
        data={data}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         setValue(selectedItem.value);
         settimeValue(selectedItem?.title);
        }}
        // defaultValue={leaveData?.leaveType}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View
           style={[
            Styles.dropdown,
            {
             width: moderateScale(143),
             height: moderateScale(45),
             justifyContent: 'center',
             alignItems: 'center'
            }
           ]}>
           <Text style={Styles.dropdownButtonTxtStyle}>
            {(selectedItem && selectedItem.title) || 'Select'}
           </Text>
           <MaterialCommunityIcons
            name={isOpened ? 'chevron-up' : 'chevron-down'}
            style={Styles.dropdownButtonArrowStyle}
           />
          </View>
         );
        }}
        renderItem={(item, index, isSelected) => {
         return (
          <View
           style={{
            ...Styles.dropdownItemStyle,
            ...(isSelected && { backgroundColor: Colors.gray })
           }}>
           <Text style={Styles.dropdownItemTxtStyle}>{item.title}</Text>
          </View>
         );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={Styles.dropdownMenuStyle}
       />
      </View>
      {timeValue == 'Days' ? (
       <SelectDropdown
        data={halfData}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         sethalfValue(selectedItem.value);
         settypeValue(selectedItem?.title);
        }}
        // defaultValue={leaveData?.leaveType}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View
           style={[
            Styles.dropdown,
            {
             width: moderateScale(143),
             height: moderateScale(45),
             justifyContent: 'center',
             alignItems: 'center',
             marginLeft: '3%',
             top: 7
            }
           ]}>
           <Text style={Styles.dropdownButtonTxtStyle}>
            {(selectedItem && selectedItem.title) || 'Select'}
           </Text>
           <MaterialCommunityIcons
            name={isOpened ? 'chevron-up' : 'chevron-down'}
            style={Styles.dropdownButtonArrowStyle}
           />
          </View>
         );
        }}
        renderItem={(item, index, isSelected) => {
         return (
          <View
           style={{
            ...Styles.dropdownItemStyle,
            ...(isSelected && { backgroundColor: Colors.gray })
           }}>
           <Text style={Styles.dropdownItemTxtStyle}>{item.title}</Text>
          </View>
         );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={Styles.dropdownMenuStyle}
       />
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
         (leaveData?.leaveType == 'Sick Leave' && timeValue == 'Hours') ? (
        <TouchableOpacity
         disabled={true}
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startDate == '' ? 'Date To' : startDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : leaveData?.leaveType == 'Short Day Leave' ? (
        <TouchableOpacity
         disabled={true}
         onPress={() => showEndDatePicker()}
         style={Styles.startDateBtn}>
         <Text allowFontScaling={false} style={Styles.dateText}>
          {startDate == '' ? 'Date To' : startDate}
         </Text>
         <Image style={Styles.dateIcon} source={DATE_ICON} />
        </TouchableOpacity>
       ) : leaveData?.leaveType == 'Emergency Leave' ? (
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
       <View style={[Styles.dateMainView, { bottom: 7 }]}>
        <DateTimePickerModal
         isVisible={isStartTimeOpen}
         mode="time"
         locale={'en_GB'}
         is24Hour={true}
         onConfirm={confirmStartTime}
         onCancel={hideStartTimePicker}
        />
        {timeValue == 'Hours' || leaveData?.leaveType == 'Short Day Leave' ? (
         <TouchableOpacity
          onPress={() => showStartTimePicker()}
          style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           {startTime == '' ? ' Start Time' : startTime}
          </Text>
          <Image style={Styles.dateIcon} source={CLOCK} />
         </TouchableOpacity>
        ) : null}
        <DateTimePickerModal
         locale={'en_GB'}
         is24Hour={true}
         isVisible={isEndTimeOpen}
         mode="time"
         onConfirm={confirmEndTime}
         onCancel={hideEndTimePicker}
        />
        {timeValue == 'Hours' || leaveData?.leaveType == 'Short Day Leave' ? (
         <TouchableOpacity
          disabled={leaveData?.leaveType == 'Short Day Leave' ? true : false}
          onPress={() => showEndTimePicker()}
          style={Styles.startDateBtn}>
          <Text allowFontScaling={false} style={Styles.dateText}>
           {endTime == '' ? 'End Time' : endTime}
          </Text>
          <Image style={Styles.dateIcon} source={CLOCK} />
         </TouchableOpacity>
        ) : null}
       </View>
       <View
        style={[
         Styles.dateMainView,
         {
          marginTop: leaveData?.leaveType == 'Short Day Leave' ? '2%' : '-1%'
         }
        ]}>
        <View
         style={[
          Styles.totalBtn,
          { marginTop: timeValue == 'Hours' ? '7%' : 0 }
         ]}>
         {leaveData?.leaveType == 'Casual Leave' ? (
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
            leaveData?.leaveType == 'Emergency leave') ? (
          <Text
           allowFontScaling={false}
           style={[
            Styles.totalText,
            { fontSize: 14, right: moderateScale(12) }
           ]}>
           {'0.5 Day'}
          </Text>
         ) : leaveData?.leaveType == 'Short Day Leave' ? (
          <Text
           allowFontScaling={false}
           style={[
            Styles.totalText,
            { fontSize: 14, right: moderateScale(12) }
           ]}>
           {dayDifference + ' ' + 'Hrs'}
          </Text>
         ) : (leaveData?.leaveType == 'Emergency Leave' &&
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
        value={reason}
        placeholderTextColor={Colors.black}
        multiline={true}
        style={Styles.reasonInput}
        onChangeText={(text: any) => setReason(text)}
       />
      </View>
      <Text
       allowFontScaling={false}
       style={{
        color: Colors.black,
        fontFamily: FontFamily.firaMedium,
        fontSize: 15,
        marginTop: '5%',
        marginLeft: '5%'
       }}>
       Remaining Balance:
       {leaveData?.leave_balance ? leaveData?.leave_balance : '0'}
      </Text>
      <View style={[Styles.btnMainView]}>
       <TouchableOpacity style={[Styles.applyBtn]}>
        <Text allowFontScaling={false} style={[Styles.applyText]}>
         Save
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
