import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, Text, View } from 'react-native';
import Styles from './Styles';
import { moderateScale } from 'react-native-size-matters';
import moment from 'moment';
import TopHeader from '../../Component/TopHeader/TopHeader';
import { Agenda } from 'react-native-calendars';
import { getAvailability } from '../../Modules/getAvailability';
import { useAppSelector } from '../../store';
import { useSelector, useDispatch } from 'react-redux';
import Loader from '../../Component/Loader';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
const Schedule = () => {
 const navigation = useNavigation<any>();
 const dispatch = useDispatch();
 const userData = useAppSelector((state) => state.dataStore.user);
 const { loading } = useSelector((state: any) => state.getAvailability);
 const [dateArr, setDateArr] = useState([]);
 const [currentMonth, setCurrentMonth] = useState('');
 const currentDate = moment().format('YYYY-MM-DD');
 const getUserAvailability = () => {
  let data = {
   id: userData?.data?.id,
   month: currentMonth ? currentMonth : currentDate
  };
  dispatch<any>(getAvailability(data)).then((response: any) => {
   console.warn('leave list 123', response?.payload?.data[0]);
   const listArr: any = {};
   response?.payload?.data.forEach(
    (event: {
     start: string | number | Date;
     end: string | number | Date;
     titles: any;
     event_color: any;
    }) => {
     const startDate = new Date(event.start);
     const endDate = new Date(event.end);
     let currentDate = new Date(startDate);

     while (currentDate <= endDate) {
      const dateString = currentDate.toISOString().split('T')[0];
      if (!listArr[dateString]) {
       listArr[dateString] = [];
      }
      listArr[dateString].push({
       name: event?.titles,
       description: event?.titles,
       day: dateString,
       //  //@ts-ignore
       color: event?.event_color // You can modify this based on your logic
      });
      currentDate.setDate(currentDate.getDate() + 1);
     }
    }
   );

   //    console.log(listArr);
   setDateArr(listArr);
  });
 };
 useEffect(() => {
  getUserAvailability();
 }, []);
 const renderEmptyDate = () => {
  return (
   <View style={Styles.noDataView}>
    <Text allowFontScaling={false} style={Styles.noText}>
     No Event Found
    </Text>
   </View>
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Availability'} />
   {loading == true ? (
    <Loader loaderStyle={{ top: responsiveScreenHeight(12) }} />
   ) : null}
   <Agenda
    //@ts-ignore
    items={dateArr}
    onDayPress={(date: any) => {
     setCurrentMonth(date.dateString), getUserAvailability();
    }}
    renderItem={(item: any, isFirst: any) => (
     //@ts-ignore
     <View style={[Styles.eventView, { backgroundColor: item?.color }]}>
      <Text allowFontScaling={false} style={Styles.eventTitle}>
       {item?.name}
      </Text>
     </View>
    )}
    renderEmptyData={renderEmptyDate}
   />

   <View style={{ height: moderateScale(8) }} />
  </SafeAreaView>
 );
};
export default Schedule;
