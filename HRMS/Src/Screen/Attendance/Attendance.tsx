import React, { useState } from 'react';
import {
 BackHandler,
 FlatList,
 Image,
 SafeAreaView,
 ScrollView,
 Text,
 View
} from 'react-native';
import Styles from './Styles';
import TopHeader from '../../Component/TopHeader/TopHeader';
import moment from 'moment';
import Colors from '../../Constants/Colors';
import { CHECK_IN } from '../../Constants/Icons';
import {
 responsiveHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import { moderateScale } from 'react-native-size-matters';
import * as Progress from 'react-native-progress';
import { data } from './data';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
export default function Attendance() {
 const [checkedInState, setCheckedInState] = useState(false);
 const navigation = useNavigation();
 useFocusEffect(
  React.useCallback(() => {
   const onBackPress = () => {
    navigation.goBack();
    // Return true to stop default back navigaton
    // Return false to keep default back navigaton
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
 //@ts-ignore
 const staticsList = ({ item, index }) => {
  return (
   <View style={Styles.staticsMainView}>
    <View style={Styles.staticsInnerView}>
     <Text allowFontScaling={false} style={Styles.titleText}>
      {item?.title}
     </Text>
     <Text allowFontScaling={false} style={Styles.titleText}>
      {item?.time}
     </Text>
    </View>
    <Progress.Bar
     progress={item?.progress}
     width={responsiveScreenWidth(83)}
     color={item?.color}
     borderWidth={0}
     unfilledColor={Colors.gray}
     height={moderateScale(9)}
    />
   </View>
  );
 };
 //@ts-ignore
 const checkInList = ({ item, index }) => {
  console.warn(
   'is time equal?',
   item?.checkInTime[index] == moment().format('hh:mm A')
  );
  return (
   <View
    style={[
     Styles.staticsMainView,
     {
      flexDirection: 'row'
     }
    ]}>
    <View style={[Styles.staticsMainView]}>
     <View
      style={[
       Styles.circleStyle,
       {
        bottom: index == data?.length - 1 ? moderateScale(10) : 0,
        backgroundColor:
         item?.checkInTime == moment().format('hh:mm A')
          ? Colors.lightDarkOrange
          : Colors.gray
       }
      ]}
     />
     {index == data?.length - 1 ? null : (
      <View
       style={[
        Styles.lineStyle,
        {
         backgroundColor:
          item?.checkInTime == moment().format('hh:mm A')
           ? Colors.lightDarkOrange
           : Colors.gray
        }
       ]}
      />
     )}
    </View>
    <View
     style={[
      Styles.checkInTextStyle,
      {
       bottom: index == data?.length - 1 ? moderateScale(10) : moderateScale(28)
      }
     ]}>
     <Text allowFontScaling={false} style={Styles.titleText}>
      CheckIn
     </Text>
     <Text allowFontScaling={false} style={Styles.timeText}>
      {item?.checkInTime}
     </Text>
    </View>
   </View>
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Attendance'} />
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={{ right: moderateScale(11) }}>
     <Text allowFontScaling={false} style={Styles.welcomeText}>
      Time Sheet
     </Text>
     <Text allowFontScaling={false} style={[Styles.dayText]}>
      {moment().format('dddd')}
      <Text
       allowFontScaling={false}
       style={[Styles.dateText, { color: Colors.white }]}></Text>
      <Text allowFontScaling={false} style={[Styles.dateText]}>
       {moment().format('MMMM D YYYY')}
      </Text>
     </Text>
    </View>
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
       <Text allowFontScaling={false} style={[Styles.checkInTime]}>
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
        ---- PM
       </Text>
      </View>
     </View>
    </View>
    <Text allowFontScaling={false} style={Styles.headingText}>
     Statistics
    </Text>
    <View style={Styles.staticsView}>
     <FlatList
      data={data}
      renderItem={staticsList}
      keyExtractor={(item) => item.id.toString()}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
     />
    </View>
    <Text
     allowFontScaling={false}
     style={[Styles.headingText, { marginTop: '8%' }]}>
     Today Activity
    </Text>
    <View style={[Styles.staticsView, { padding: 11 }]}>
     <View style={Styles.listView}>
      <FlatList
       data={data}
       renderItem={checkInList}
       keyExtractor={(item) => item.id.toString()}
       showsHorizontalScrollIndicator={false}
       showsVerticalScrollIndicator={false}
      />
     </View>
    </View>

    <View style={{ height: responsiveHeight(4) }} />
   </ScrollView>
  </SafeAreaView>
 );
}
