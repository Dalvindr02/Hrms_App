import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Image, SafeAreaView, ScrollView, Text, View } from 'react-native';
import Styles from './Styles';
import { USER } from '../../Constants/Icons';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';
import FontFamily from '../../Constants/FontFamily';
import TopHeader from '../../Component/TopHeader/TopHeader';
const Schedule = () => {
 const navigation = useNavigation<any>();
 const [selected, setSelected] = useState('');

 const dateArr = [
  { date: '2023-08-01', status: 'present' },
  { date: '2023-08-02,', status: 'present' },
  { date: '2023-08-03', status: 'absent' },
  { date: '2023-08-04,', status: 'present' },
  { date: '2023-08-08', status: 'absent' },
  { date: '2023-08-17', status: 'absent' },
  { date: '2023-08-18', status: 'absent' }
 ];

 const getPreviousDaysOfMonth = function (year: any, month: any) {
  var currentDate = moment();
  var startOfMonth = moment(year + '-' + month, 'YYYY-MM').startOf('month');
  var endOfPreviousMonth = currentDate.clone().subtract(1, 'days'); // Clone the current date before modifying it
  var arrDays = [];

  while (endOfPreviousMonth.isSameOrAfter(startOfMonth)) {
   arrDays.push(endOfPreviousMonth.format('YYYY-MM-DD')); // Use 'YYYY-MM-DD' format
   endOfPreviousMonth.subtract(1, 'days');
  }

  return arrDays;
 };

 const getDayOfWeek = (date: any) => {
  return moment(date).weekday();
 };
 const generateMarkedDates = (previousDates: any) => {
  const markedDates: any = {};

  previousDates.forEach((date: any) => {
   const dayOfWeek = getDayOfWeek(date);

   if (dayOfWeek === 0 || dayOfWeek === 6) {
    // Saturday or Sunday
    // Set the `marked` property to true and `selectedColor` property to green
    markedDates[date] = {
     //  marked: true,
     //  selected: true,
     //  selectedColor: Colors.listColor
    };
   } else {
    // Weekday
    // Set the `marked` property to true and `selectedColor` property to yellow
    markedDates[date] = {
     //  marked: true,
     selected: true,
     selectedColor: Colors.calendarGreen
    };
   }
  });

  // Check if the date is in the `dateArr` array and set the `selectedColor` property to green if it is
  for (const date of dateArr) {
   if (date.status === 'absent') {
    markedDates[date.date].selectedColor = Colors.redCarmine;
   }
  }

  return markedDates;
 };

 var currentDate = new Date();
 var currentYear = currentDate.getFullYear();
 var currentMonth = currentDate.getMonth() + 1;
 var dateList = getPreviousDaysOfMonth(currentYear, currentMonth);
 console.warn(dateList);
 return (
  <SafeAreaView style={Styles.container}>
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.container}>
     <TopHeader />
     <Text allowFontScaling={false} style={Styles.profileText}>
      Presence
     </Text>
     <View style={Styles.mapView}>
      <Calendar
       onDayPress={(day) => {
        setSelected(day.dateString);
       }}
       markedDates={{
        ...generateMarkedDates(dateList),
        [selected]: { selected: true, selectedColor: Colors.black }
       }}
       theme={{
        backgroundColor: '#ffffff',
        calendarBackground: '#ffffff',
        textSectionTitleColor: '#b6c1cd',
        textSectionTitleDisabledColor: '#d9e1e8',
        selectedDayBackgroundColor: Colors.black,
        selectedDayTextColor: '#ffffff',
        todayTextColor: Colors.white,
        dayTextColor: '#2d4150',
        textDisabledColor: '#d9e1e8',
        arrowColor: Colors.black,
        disabledArrowColor: '#d9e1e8',
        monthTextColor: Colors.black,
        todayBackgroundColor: Colors.black,
        textMonthFontSize: 18,
        textMonthFontFamily: FontFamily.latoRegular,
        textMonthFontWeight: 'bold',
        textDayHeaderFontSize: 15
       }}
      />
      <View style={Styles.daysView}></View>
      <View style={[Styles.daysView, { marginTop: 10 }]}>
       <View style={Styles.daysInnerView}>
        <View style={Styles.greenView} />
       </View>
       <View style={[Styles.daysInnerView, { width: moderateScale(90) }]}>
        <View style={Styles.blackView} />
       </View>
       <View style={Styles.daysInnerView}>
        <View style={Styles.redView} />
       </View>
      </View>
      <View style={{ height: moderateScale(20) }} />
     </View>
    </View>
    <View style={{ height: moderateScale(20) }} />
   </ScrollView>
  </SafeAreaView>
 );
};
export default Schedule;
