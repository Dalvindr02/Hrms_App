import React from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Styles from './Styles';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import Feather from 'react-native-vector-icons/Feather';

export default function Home() {
 return (
  <SafeAreaView style={Styles.container}>
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.container}>
     <TopHeader />
     <View style={Styles.topView}>
      <Text allowFontScaling={false} style={Styles.monthText}>
       September
      </Text>
      <View style={Styles.activityView}>
       <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View style={Styles.coloredBox}>
         <Text allowFontScaling={false} style={Styles.boxText}>
          23
         </Text>
        </View>
        <Text allowFontScaling={false} style={Styles.boxHeadingText}>
         Working
        </Text>
        <Text allowFontScaling={false} style={Styles.daysText}>
         days
        </Text>
       </View>
       <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View
         style={[Styles.coloredBox, { backgroundColor: Colors.lightYellow }]}>
         <Text allowFontScaling={false} style={Styles.boxText}>
          184
         </Text>
        </View>
        <Text allowFontScaling={false} style={Styles.boxHeadingText}>
         Log
        </Text>
        <Text allowFontScaling={false} style={Styles.daysText}>
         hours
        </Text>
       </View>
       <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View
         style={[Styles.coloredBox, { backgroundColor: Colors.lightPink }]}>
         <Text allowFontScaling={false} style={Styles.boxText}>
          01
         </Text>
        </View>

        <Text
         allowFontScaling={false}
         style={[Styles.boxHeadingText, { top: '9%' }]}>
         Holidays
        </Text>
        <Text>{''}</Text>
       </View>
       <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View
         style={[Styles.coloredBox, { backgroundColor: Colors.darkWhite }]}>
         <Text allowFontScaling={false} style={Styles.boxText}>
          10
         </Text>
        </View>
        <Text
         allowFontScaling={false}
         style={[Styles.boxHeadingText, { top: '9%' }]}>
         Off days
        </Text>
        <Text>{''}</Text>
       </View>
      </View>
      <View style={Styles.lineStyle} />
      <View style={Styles.scheduleView}>
       <Text allowFontScaling={false} style={Styles.scheduleText}>
        View Schedule
       </Text>
       <Feather name="chevron-right" size={25} color={Colors.black} />
      </View>
      <View style={{ height: 15 }} />
     </View>
     <Text allowFontScaling={false} style={Styles.upcomingHeading}>
      Upcoming Events
     </Text>
     <View style={Styles.upcomingView}>
      <View style={{ height: moderateScale(30) }} />

      <View style={Styles.mainColoredView}>
       <View style={Styles.upcomingColoredBox}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         15
         <Text allowFontScaling={false} style={Styles.augustText}>
          th, August
         </Text>
        </Text>
        <Text allowFontScaling={false} style={Styles.independentText}>
         Independence{'\n'}Day
        </Text>
        <Text allowFontScaling={false} style={Styles.nationalHoliday}>
         National Holiday
        </Text>
       </View>
       <View
        style={[
         Styles.upcomingColoredBox,
         { backgroundColor: Colors.purpleCard }
        ]}>
        <Text allowFontScaling={false} style={Styles.dateText}>
         30
         <Text style={Styles.augustText}>th, August</Text>
        </Text>
        <Text allowFontScaling={false} style={Styles.independentText}>
         Raksha {'\n'}Bandhan
        </Text>
        <Text allowFontScaling={false} style={Styles.nationalHoliday}>
         National Holiday
        </Text>
       </View>
      </View>
      <View style={{ height: moderateScale(30) }} />
     </View>
    </View>
    <View style={{ height: 30 }} />
   </ScrollView>
  </SafeAreaView>
 );
}
