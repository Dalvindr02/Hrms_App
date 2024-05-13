import React, { useEffect } from 'react';
import {
 Image,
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
import { CHECK_IN, USER } from '../../Constants/Icons';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import Feather from 'react-native-vector-icons/Feather';
import { useAppSelector } from '../../store';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
export default function Home() {
 const userData = useAppSelector((state) => state.dataStore.user);
 const navigation = useNavigation<any>();
 const checkToken = async () => {
  let token: any = await AsyncStorage.getItem('token');
  console.warn('token 123', token);
 };
 useEffect(() => {
  checkToken();
  console.warn('data 123', userData);
 }, []);
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'DashBoard'} isBack={false} />
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.container}>
     <View style={Styles.topView}>
      <View style={Styles.activityView}>
       <View style={{ justifyContent: 'center' }}>
        <View style={Styles.mainView}>
         <Image
          style={Styles.headerIcon}
          //@ts-ignore
          source={{ uri: userData?.userInfo?.photo }}
         />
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
         9:00 AM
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
         6:30 PM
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
        18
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
        02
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
        03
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
     <TouchableOpacity style={Styles.viewAll}>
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
     <View style={Styles.eventMainView}>
      <Image style={Styles.eventImage} source={USER} />
      <View style={Styles.eventTextView}>
       <Text allowFontScaling={false} style={Styles.eventMainHeading}>
        Princy Jain
       </Text>
       <Text allowFontScaling={false} style={Styles.eventDateText}>
        20 Apr 2024
       </Text>
      </View>
      <View style={Styles.eventBtn}>
       <Text allowFontScaling={false} style={Styles.leaveText}>
        Birthday
       </Text>
      </View>
     </View>
     <View style={Styles.eventMainView}>
      <View style={Styles.holidayView}>
       <Text style={[Styles.headingText, { color: Colors.white }]}>VS</Text>
      </View>
      <View style={Styles.eventTextView}>
       <Text allowFontScaling={false} style={Styles.eventMainHeading}>
        Vaisakhi
       </Text>
       <Text allowFontScaling={false} style={Styles.eventDateText}>
        20 Apr 2024
       </Text>
      </View>
      <View style={[Styles.eventBtn, { backgroundColor: Colors.darkOrange }]}>
       <Text allowFontScaling={false} style={Styles.leaveText}>
        Holiday
       </Text>
      </View>
     </View>
    </View>
    <View style={{ height: 30 }} />
   </ScrollView>
  </SafeAreaView>
 );
}
