import React, { useState } from 'react';
import {
 View,
 Text,
 StyleSheet,
 FlatList,
 TouchableOpacity,
 SafeAreaView,
 Image,
 Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import { responsiveScreenHeight } from 'react-native-responsive-dimensions';
import TopHeader from '../../Component/TopHeader/TopHeader';
import moment from 'moment';
import AddOverTime from './AddOverTime';
import { useNavigation } from '@react-navigation/native';

const data = [
 {
  id: 1,
  createdBy: 'Sumeep Singh Mann',
  user: 'Dalvinder Singh',
  duration: '0d 2h 0m',
  description: 'Test',
  avatar: 'https://i.pravatar.cc/50?img=7' // Placeholder avatar URL
 },
 {
  id: 2,
  createdBy: 'Dalvinder Singh',
  user: 'Dalvinder Singh',
  duration: '0d 4h 0m',
  description: 'Test',
  avatar: 'https://i.pravatar.cc/50?img=7'
 },
 {
  id: 3,
  createdBy: 'Dalvinder Singh',
  user: 'Dalvinder Singh',
  duration: '0d 5h 0m',
  description: 'Test',
  avatar: 'https://i.pravatar.cc/50?img=8'
 }
];
const OverTime = () => {
 const [modalVisible, setModalVisible] = useState(false);
 const [showOverTime, setShowOverTime] = useState(false);
 const [startDateTime, setStartDateTime] = useState('');
 const [endDateTime, setEndDateTime] = useState('');
 const [duration, setDuration] = useState('');
 const [startTimeOpen, setStartTimeOpen] = useState(false);
 const [endTimeOpen, setEndTimeOpen] = useState(false);
 const navigation = useNavigation<any>();
 const [itemData, setItemData] = useState<any>('');
 const showStartTimePicker = () => {
  setStartTimeOpen(true);
 };

 const confirmStartTime = (time: any) => {
  const currentDate = moment(time).format('DD-MM-YYYY hh:mm:ss');
  setStartDateTime(currentDate);
  hideStartTimePicker();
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
  const currentDate = moment(time).format('DD-MM-YYYY hh:mm:ss');
  setEndDateTime(currentDate);
  hideEndTimePicker();

  // Calculate the difference
  if (startDateTime) {
   const startTime = moment(startDateTime, 'DD-MM-YYYY hh:mm:ss');
   const endTime = moment(currentDate, 'DD-MM-YYYY hh:mm:ss');
   const duration: any = moment.duration(endTime.diff(startTime));

   // Extract days, hours, and minutes from the duration
   const days = duration.days();
   const hours = duration.hours();
   const minutes = duration.minutes();

   // Format the duration string
   const durationString = `${days}d ${hours}h ${minutes}m`;

   setDuration(durationString);
  }
 };
 const hideEndTimePicker = () => {
  setEndTimeOpen(false);
 };
 const renderCard = ({ item }: any) => (
  <TouchableOpacity
   onPress={() => [
    setModalVisible(!modalVisible),
    navigation?.navigate('ShowOverTime', { itemData: item })
   ]}
   activeOpacity={0.5}
   style={styles.card}>
   {/* Avatar and Created By */}
   <View style={styles.headerRow}>
    <View style={styles.avatarWrapper}>
     <Image source={{ uri: item.avatar }} style={styles.avatar} />
    </View>
    <View style={styles.infoWrapper}>
     <Text
      allowFontScaling={false}
      style={[styles.label, { top: responsiveScreenHeight(1) }]}>
      <Text allowFontScaling={false} style={[styles.createdBy]}>
       Created By:{' '}
      </Text>
      {item.createdBy}
     </Text>
     <Text
      allowFontScaling={false}
      style={[
       styles.label,
       { top: responsiveScreenHeight(1), fontSize: 13, left: 1 }
      ]}>
      <Text
       allowFontScaling={false}
       style={[styles.createdBy, { fontSize: 13 }]}>
       User:{' '}
      </Text>
      {item.user}
     </Text>
    </View>

    <Icon
     disabled={true}
     name="chevron-right"
     size={30}
     color={Colors.black}
     style={{ left: 9 }}
    />
   </View>
  </TouchableOpacity>
 );

 return (
  <SafeAreaView style={styles.container}>
   <TopHeader heading={'Over Time'} />
   <TouchableOpacity
    onPress={() => setShowOverTime(!showOverTime)}
    activeOpacity={0.4}
    style={styles.addButton}>
    <Text allowFontScaling={false} style={styles.addButtonText}>
     Add {'+'}
    </Text>
   </TouchableOpacity>
   <FlatList
    data={data}
    showsVerticalScrollIndicator={false}
    keyExtractor={(item) => item.id.toString()}
    renderItem={renderCard}
    contentContainerStyle={styles.listContent}
   />
   <AddOverTime
    modalVisible={showOverTime}
    onPress={() => setShowOverTime(!showOverTime)}
    isStartDatePickerVisible={startTimeOpen}
    openStartPicker={showStartTimePicker}
    selectStartTimePicker={confirmStartTime}
    hideStartTimePicker={hideStartTimePicker}
    startTime={startDateTime}
    isEndDatePickerVisible={endTimeOpen}
    selectEndTimePicker={confirmEndTime}
    hideEndTimePicker={hideEndTimePicker}
    showEndTimePicker={showEndTimePicker}
    endTime={endDateTime}
    duration={duration}
   />
  </SafeAreaView>
 );
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.white
 },
 header: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: moderateScale(16),
  backgroundColor: Colors.white,
  borderBottomWidth: 1,
  borderBottomColor: Colors.grayBackground
 },
 title: {
  fontSize: 18,
  fontFamily: FontFamily.firaMedium,
  color: Colors.black
 },

 addButton: {
  padding: 11,
  backgroundColor: Colors.darkOrange,
  borderRadius: 7,
  width: moderateScale(90),
  alignSelf: 'flex-end',
  right: moderateScale(16),
  marginTop: '5%',
  justifyContent: 'center',
  alignItems: 'center'
 },
 addButtonText: {
  color: Colors.white,
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
 },
 listContent: {
  padding: moderateScale(16)
 },
 card: {
  backgroundColor: Colors.white,
  borderRadius: 8,
  padding: moderateScale(16),
  marginBottom: moderateScale(16),
  shadowColor: '#000',
  borderWidth: 1,
  borderColor: Colors.grayBackground,
  shadowOffset: { width: 0, height: 1 },
  shadowRadius: 1
 },

 headerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: moderateScale(12)
 },

 avatarWrapper: {
  width: 40,
  height: 40,
  borderRadius: 20,
  //   overflow: 'hidden',
  marginRight: moderateScale(12)
 },
 avatar: {
  width: '140%',
  height: '140%',
  borderRadius: 30,
  resizeMode: 'cover'
 },
 infoWrapper: {
  flex: 1,
  marginLeft: '6%'
 },

 createdBy: {
  fontSize: 16,
  fontFamily: FontFamily.firaMedium,
  color: Colors.black
 },
 user: {
  fontSize: 14,
  fontFamily: FontFamily.firaRegular,
  color: Colors.pencilColor
 },
 detailsWrapper: {
  marginTop: moderateScale(8)
 },

 label: {
  fontSize: 14,
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  marginVertical: 2
 },
 labelTitle: {
  color: Colors.black,
  fontSize: 12,
  fontFamily: FontFamily.firaMedium
 }
});

export default OverTime;
