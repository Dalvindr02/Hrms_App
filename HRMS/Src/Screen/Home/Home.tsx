import React, { useEffect, useState } from 'react';
import {
 Alert,
 BackHandler,
 FlatList,
 Image,
 NativeModules,
 SafeAreaView,
 ScrollView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Styles from './Styles';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import {
 APP_LOGO,
 CAKE,
 CHECK_IN,
 HOLIDAY,
 PARTY,
 WORK
} from '../../Constants/Icons';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Feather from 'react-native-vector-icons/Feather';
import { useAppSelector } from '../../store';
import moment from 'moment';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { getEvent } from '../../Modules/getEvents';
import { getPunchList } from '../../Modules/getPunchList';
import { getAttendance } from '../../Modules/getAttendance';
import { useSelector, useDispatch } from 'react-redux';
import FontFamily from '../../Constants/FontFamily';
export default function Home() {
 const { PipModule } = NativeModules;
 const enterPiPMode = () => {
  PipModule.enterPipMode();
 };
 const [events, setEvents] = useState('');
 const [checkInTime, setcheckInTime] = useState('');
 const [checkOutTime, setcheckOutTime] = useState('');
 const [attendance, setAttendance] = useState<any>('');
 const dispatch = useDispatch();
 const userData = useAppSelector((state) => state.dataStore.user);
 const { punchLoading } = useAppSelector((state) => state.getPunchList);
 const navigation = useNavigation<any>();
 useFocusEffect(
  React.useCallback(() => {
   const backAction = () => {
    Alert.alert('Hold on!', 'Are you sure you want to go back?', [
     {
      text: 'Cancel',
      onPress: () => null,
      style: 'cancel'
     },
     { text: 'YES', onPress: () => BackHandler.exitApp() }
    ]);
    return true;
   };

   const backHandler = BackHandler.addEventListener(
    'hardwareBackPress',
    backAction
   );

   return () => backHandler.remove();
  }, [])
 );
 const getAllEvents = () => {
  dispatch<any>(getEvent()).then((response: any) => {
   console.warn('leave list 123', response?.payload?.data);
   setEvents(response?.payload.data);
  });
 };
 const getUserPunchList = () => {
  dispatch<any>(getPunchList()).then((response: any) => {
   console.warn('punch list 123', response?.payload?.data);
   setcheckOutTime(response?.payload?.data?.check_out);
   setcheckInTime(response?.payload?.data?.check_in);
  });
 };
 const getAttendanceList = () => {
  dispatch<any>(getAttendance()).then((response: any) => {
   console.warn('punch list 123', response?.payload?.data);
   setAttendance(response?.payload?.data);
  });
 };

 useEffect(() => {
  getAllEvents();
  getUserPunchList();
  getAttendanceList();
  console.warn(' 123 role', userData?.data?.id);
 }, []);
 const eventList = ({ item, index }: any) => {
  return (
   <View style={Styles.eventMainView}>
    {item?.photo?.match(/^https?:\/\/.+\/.+$/) ? (
     <Image
      style={{
       width: moderateScale(45),
       height: moderateScale(45),
       borderRadius: 30
      }}
      source={{ uri: item?.photo }}
     />
    ) : (
     <View style={Styles.holidayView}>
      <Image style={Styles.holidayImage} source={APP_LOGO} />
     </View>
    )}
    <View style={Styles.eventTextView}>
     <Text allowFontScaling={false} style={Styles.eventMainHeading}>
      {item?.event_name}
     </Text>
     <Text
      allowFontScaling={false}
      style={[
       Styles.eventDateText,
       { marginTop: responsiveScreenHeight(0.3), fontSize: 12 }
      ]}>
      {item?.type}
     </Text>
     <Text
      allowFontScaling={false}
      style={[
       Styles.eventDateText,
       { marginTop: responsiveScreenHeight(0.3) }
      ]}>
      {moment(item?.date).format('DD-MM-YYYY')}
     </Text>
    </View>
    {item?.type == 'BirthDay' ? (
     <Image style={Styles.eventIcon} source={CAKE} />
    ) : item?.type == 'Event' ? (
     <Image style={Styles.eventIcon} source={PARTY} />
    ) : item?.type == 'Holiday' ? (
     <Image style={Styles.eventIcon} source={HOLIDAY} />
    ) : item?.type == 'Work Anniversary' ? (
     <Image style={Styles.workIcon} source={WORK} />
    ) : null}
   </View>
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'DashBoard'} isBack={false} />
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.container}>
     <View style={Styles.topView}>
      <View style={Styles.activityView}>
       <View style={{ justifyContent: 'center' }}>
        <View style={Styles.mainView}>
         <TouchableOpacity
         // disabled={Platform.OS == 'ios' ? true : false}
         // onPress={() => enterPiPMode()}
         >
          {userData?.userInfo?.photo == '' ||
          userData?.userInfo?.photo == null ? (
           <Icon
            size={60}
            style={{ left: responsiveScreenWidth(3) }}
            name="user-alt"
            color={Colors.black}
           />
          ) : (
           <Image
            style={Styles.headerIcon}
            //@ts-ignore
            source={{ uri: userData?.userInfo?.photo }}
           />
          )}
         </TouchableOpacity>
         <View style={Styles.textWidth}>
          <Text allowFontScaling={false} style={Styles.mainHeading}>
           {userData?.data?.name}
          </Text>
          <Text allowFontScaling={false} style={Styles.dateView}>
           {userData?.userInfo?.position}
          </Text>
         </View>
        </View>
        <Text allowFontScaling={false} style={Styles.welcomeText}>
         Welcome Back...
        </Text>
        <Text allowFontScaling={false} style={[Styles.dayText]}>
         {moment().format('dddd')}
         <Text
          allowFontScaling={false}
          style={[Styles.dateText, { color: Colors.white }]}>
          {'.'}
         </Text>
         <Text allowFontScaling={false} style={[Styles.dateText]}>
          {moment().format('MMMM D YYYY')}
         </Text>
        </Text>
       </View>
      </View>

      <View style={{ height: 15 }} />
     </View>
     <Text allowFontScaling={false} style={Styles.headingText}>
      Check In-Out
     </Text>
     <View style={Styles.checkInView}>
      <View style={Styles.checkInnnerView}>
       <Image style={Styles.checkInIcon} source={CHECK_IN} />
       <View
        style={{
         marginLeft: responsiveScreenWidth(8),
         bottom: moderateScale(25)
        }}>
        <Text allowFontScaling={false} style={Styles.checkInText}>
         Check In
        </Text>
        <Text allowFontScaling={false} style={Styles.checkInTime}>
         {checkInTime == '' || checkInTime == null
          ? '--------'
          : moment(checkInTime).format('hh:mm A')}
        </Text>
       </View>
      </View>
      <View style={Styles.checkInnnerView}>
       <Image
        style={[Styles.checkInIcon, { tintColor: Colors.redCard }]}
        source={CHECK_IN}
       />
       <View
        style={{
         marginLeft: responsiveScreenWidth(8),
         bottom: moderateScale(25)
        }}>
        <Text allowFontScaling={false} style={Styles.checkInText}>
         Check Out
        </Text>
        <Text
         allowFontScaling={false}
         style={[Styles.checkInTime, { color: Colors.redCard }]}>
         {checkOutTime == '' || checkOutTime == null
          ? '--------'
          : moment(checkOutTime).format('hh:mm A')}
        </Text>
       </View>
      </View>
     </View>
    </View>

    <Text allowFontScaling={false} style={Styles.headingText}>
     Attendance
    </Text>

    <View style={Styles.attendanceView}>
     <View style={{ justifyContent: 'center', alignItems: 'center' }}>
      <View style={Styles.coloredView}>
       <Text allowFontScaling={false} style={Styles.viewText}>
        {attendance?.present ? attendance?.present : '0'}
       </Text>
       <Text allowFontScaling={false} style={Styles.daysText}>
        Days
       </Text>
      </View>
      <Text allowFontScaling={false} style={Styles.viewTextStyle}>
       Present
      </Text>
     </View>
     <View
      style={{
       justifyContent: 'center',
       alignItems: 'center',
       right: moderateScale(5)
      }}>
      <View
       style={[Styles.coloredView, { backgroundColor: Colors.lightOrange }]}>
       <Text
        allowFontScaling={false}
        style={[Styles.viewText, { color: Colors.lightDarkOrange }]}>
        {attendance?.absent ? attendance?.absent : '0'}
       </Text>
       <Text allowFontScaling={false} style={Styles.daysText}>
        Days
       </Text>
      </View>
      <Text allowFontScaling={false} style={Styles.viewTextStyle}>
       Absent
      </Text>
     </View>

     <View
      style={{
       justifyContent: 'center',
       alignItems: 'center',
       right: moderateScale(10)
      }}>
      <View
       style={[Styles.coloredView, { backgroundColor: Colors.lightRedColor }]}>
       <Text
        allowFontScaling={false}
        style={[Styles.viewText, { color: Colors.red }]}>
        {attendance?.late ? attendance?.late : '0'}
       </Text>
       <Text allowFontScaling={false} style={[Styles.daysText]}>
        Days
       </Text>
      </View>
      <Text allowFontScaling={false} style={Styles.viewTextStyle}>
       Late
      </Text>
     </View>

     <TouchableOpacity
      onPress={() => navigation.navigate('ApplyLeave')}
      style={Styles.leaveBtn}>
      <Text allowFontScaling={false} style={Styles.leaveText}>
       Leave Request
      </Text>
     </TouchableOpacity>
    </View>
    <View style={Styles.eventHeadingView}>
     <Text allowFontScaling={false} style={Styles.headingText}>
      Events
     </Text>
     <TouchableOpacity
      onPress={() => navigation.navigate('ViewAll', { data: events })}
      style={Styles.viewAll}>
      <Text style={[Styles.headingText, { fontSize: 14 }]}>View all</Text>
      <Feather
       name="chevron-right"
       size={22}
       color={Colors.black}
       style={{ top: moderateScale(4) }}
      />
     </TouchableOpacity>
    </View>
    <View style={Styles.eventView}>
     {events?.length > 0 ? (
      <FlatList
       data={events?.slice(0, 3)}
       renderItem={eventList}
       key={'_'}
       keyExtractor={(item: any) => '_' + item.id}
       showsVerticalScrollIndicator={false}
      />
     ) : (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
       <Text
        allowFontScaling={false}
        style={{
         color: Colors.black,
         fontFamily: FontFamily.firaRegular,
         fontSize: 15
        }}>
        No Events Found
       </Text>
      </View>
     )}
    </View>

    <View style={{ height: 30 }} />
   </ScrollView>
  </SafeAreaView>
 );
}
