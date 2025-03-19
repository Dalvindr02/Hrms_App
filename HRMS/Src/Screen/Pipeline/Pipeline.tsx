import React, { useState } from 'react';
import { View, Text, FlatList, Image, SafeAreaView } from 'react-native';
import Colors from '../../Constants/Colors';
import TopHeader from '../../Component/TopHeader/TopHeader';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import ActionMenu from './ActionMenu';
import { useNavigation } from '@react-navigation/native';
import ShareComponent from './MenuBarComponent/ShareComponent';
import Styles from './Styles';
import ShortlistedForm from './MenuBarComponent/ShortlistedForm';
import IntroductoryForm from './MenuBarComponent/IntroductoryForm';
import { Alert } from 'react-native';
import moment from 'moment';
import MoveToEmployee from './MenuBarComponent/MoveToEmployee';
const data = [
 {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  status: 'Registered',
  jobProfile: 'Software Engineer',
  phoneNumber: '123-456-7890',
  profileStatus: 'Complete',
  image: 'https://i.pravatar.cc/50?img=8' // Replace with actual image URLs
 },
 {
  id: '2',
  name: 'Jane Smith',
  email: 'smith@example.com',
  status: 'Signup',
  jobProfile: 'Product Manager',
  phoneNumber: '098-765-4321',
  profileStatus: 'Pending',
  image: 'https://i.pravatar.cc/50?img=9' // Replace with actual image URLs
 }
];
const shareData = [
 { id: 1, title: 'item1' },
 { id: 2, title: 'item2' },
 { id: 3, title: 'item3' }
];
export default function Pipeline() {
 const [showShareForm, setShowShareForm] = useState(false);
 const [showEmployeeForm, setshowEmployeeForm] = useState(false);
 const [showShelfForm, setshowShelfForm] = useState(false);
 const [showIntroForm, setShowIntroForm] = useState(false);
 const [startDateTime, setStartDateTime] = useState('');
 const [endDateTime, setEndDateTime] = useState('');
 const [duration, setDuration] = useState('');
 const [startTimeOpen, setStartTimeOpen] = useState(false);
 const [endTimeOpen, setEndTimeOpen] = useState(false);
 const [isDateOpen, setisDateOpen] = useState(false);
 const [startDate, setStartDate] = useState('');
 const navigation = useNavigation<any>();

 const showDatePicker = () => {
  setisDateOpen(true);
 };
 const showStartTimePicker = () => {
  setStartTimeOpen(true);
 };

 const confirmStartTime = (time: any) => {
  const currentTime = moment(time).format('HH:MM:SS ');
  setStartDateTime(currentTime);
  hideStartTimePicker();
 };
 const confirmDate = (date: any) => {
  const currentDate = moment(date).format('DD-MM-YYYY ');
  setStartDate(currentDate);
  hideDatePicker();
 };
 const hideDatePicker = () => {
  setisDateOpen(false);
 };
 const hideStartTimePicker = () => {
  setStartTimeOpen(false);
 };

 const showEndTimePicker = () => {
  if (startDateTime == '') {
   Alert.alert('Select Start Time First');
  } else {
   setEndTimeOpen(true);
  }
 };

 const confirmEndTime = (time: any) => {
  const currentTime = moment(time).format('HH:MM:SS ');
  setEndDateTime(currentTime);
  hideEndTimePicker();

  // Calculate the difference
 };
 const hideEndTimePicker = () => {
  setEndTimeOpen(false);
 };
 const renderItem = ({ item }: any) => (
  <View style={Styles.card}>
   {/* Left Section */}
   <View style={Styles.leftSection}>
    <Image source={{ uri: item.image }} style={Styles.image} />
    <Text allowFontScaling={false} style={Styles.name}>
     {item.name}
    </Text>
    <Text
     allowFontScaling={false}
     style={[Styles.jobProfile, { fontSize: 11 }]}>
     {item.jobProfile}
    </Text>
   </View>

   {/* Right Section */}
   <View style={Styles.rightSection}>
    <View
     style={{
      alignSelf: 'flex-end',
      left: responsiveScreenWidth(3)
     }}>
     <ActionMenu
      onSharePress={() => setShowShareForm(!showShareForm)}
      onShelfPress={() => setshowEmployeeForm(!showEmployeeForm)}
      onPressView={() => navigation?.navigate('ViewUserDetail')}
      onPressIntroCall={() => setShowIntroForm(!showIntroForm)}
     />
     <ShareComponent
      onPress={() => setShowShareForm(!showShareForm)}
      modalVisible={showShareForm}
      data={shareData}
     />
     <IntroductoryForm
      modalVisible={showIntroForm}
      onPress={() => setShowIntroForm(!showIntroForm)}
      isStartDatePickerVisible={startTimeOpen}
      openStartPicker={showStartTimePicker}
      selectStartTimePicker={confirmStartTime}
      hideStartTimePicker={hideStartTimePicker}
      startTime={startDateTime}
      isEndDatePickerVisible={endTimeOpen}
      selectEndTimePicker={confirmEndTime}
      hideEndTimePicker={hideEndTimePicker}
      showEndTimePicker={showEndTimePicker}
      isDatePickerVisible={isDateOpen}
      selectDatePicker={confirmDate}
      hideDatePicker={hideDatePicker}
      onPressStartDate={showDatePicker}
      startDate={startDate}
      endTime={endDateTime}
      duration={duration}
      data={shareData}
     />
     {/* <ShelfComponent
      onPress={() => setshowShelfForm(!showShelfForm)}
      modalVisible={showShelfForm}
     /> */}

     {/* <ShortlistedForm
      onPress={() => setshowShelfForm(!showShelfForm)}
      modalVisible={showShelfForm}
      data={shareData}
     /> */}

     <MoveToEmployee
      onPress={() => setshowEmployeeForm(!showEmployeeForm)}
      modalVisible={showEmployeeForm}
     />
    </View>
    <View style={Styles.infoRow}>
     <Text allowFontScaling={false} style={Styles.label}>
      E-mail:
     </Text>
     <Text style={Styles.value}>{item.email}</Text>
    </View>
    <View style={Styles.infoRow}>
     <Text allowFontScaling={false} style={Styles.label}>
      Phone:
     </Text>
     <Text style={Styles.value}>{item.phoneNumber}</Text>
    </View>
    <View style={Styles.infoRow}>
     <Text allowFontScaling={false} style={Styles.label}>
      Status:
     </Text>
     <View style={[Styles.statusView]}>
      <View
       style={[
        Styles.circleStyle,
        {
         backgroundColor:
          item.status == 'Registered' ? Colors.skyBlueCard : Colors.redCard
        }
       ]}
      />
      <Text
       allowFontScaling={false}
       style={[
        Styles.statusTextStyle,
        {
         color:
          item.status == 'Registered' ? Colors.skyBlueCard : Colors.redCard
        }
       ]}>
       {item.status}
      </Text>
     </View>
    </View>
    <View style={Styles.infoRow}>
     <Text allowFontScaling={false} style={Styles.label}>
      Profile Status:
     </Text>
     <View style={[Styles.statusView]}>
      <View
       style={[
        Styles.circleStyle,
        {
         backgroundColor:
          item.profileStatus == 'Pending' ? Colors.skyBlueCard : Colors.green
        }
       ]}
      />
      <Text
       allowFontScaling={false}
       style={[
        Styles.statusTextStyle,
        {
         color:
          item.profileStatus == 'Pending' ? Colors.skyBlueCard : Colors.green
        }
       ]}>
       {item.profileStatus}
      </Text>
     </View>
    </View>
    {/* <TouchableOpacity style={styles.button}>
     <Text style={styles.buttonText}>Add CV</Text>
    </TouchableOpacity> */}
   </View>
  </View>
 );

 return (
  <SafeAreaView style={{ flex: 1 }}>
   <TopHeader heading={'Pipeline'} />
   <View style={{ marginTop: responsiveScreenHeight(1.2) }}>
    <FlatList
     data={data}
     renderItem={renderItem}
     keyExtractor={(item) => item.id}
    />
   </View>
  </SafeAreaView>
 );
}
