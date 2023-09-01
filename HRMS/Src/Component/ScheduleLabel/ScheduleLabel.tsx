import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import Styles from './Styles';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import FontFamily from '../../Constants/FontFamily';
const ScheduleLabel = () => {
 return (
  <View style={[Styles.daysView, { marginTop: '10%' }]}>
   <View style={[Styles.daysInnerView, { width: moderateScale(262) }]}>
    <View style={Styles.greenView} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     My Availability : 09 am to 6:30 pm (Weekdays)
    </Text>
   </View>
   <View style={[Styles.daysInnerView, { width: moderateScale(66) }]}>
    <View style={[Styles.blackView, { backgroundColor: Colors.lightGreen }]} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     Presence
    </Text>
   </View>
   <View style={[Styles.daysInnerView, { width: moderateScale(48) }]}>
    <View style={Styles.redView} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     Leave
    </Text>
   </View>
   <View style={[Styles.daysInnerView, { width: moderateScale(56) }]}>
    <View style={[Styles.blackView, { backgroundColor: Colors.yellowCard }]} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     Holiday
    </Text>
   </View>
   <View style={[Styles.daysInnerView, { width: moderateScale(46) }]}>
    <View style={[Styles.blackView, { backgroundColor: Colors.skyBlueCard }]} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     Tasks
    </Text>
   </View>
   <View style={[Styles.daysInnerView, { width: moderateScale(52) }]}>
    <View style={[Styles.blackView, { backgroundColor: Colors.pinkCard }]} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     Events
    </Text>
   </View>
   <View style={[Styles.daysInnerView, { width: moderateScale(70) }]}>
    <View style={[Styles.blackView, { backgroundColor: Colors.purpleCard }]} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     Over Time
    </Text>
   </View>
   <View style={[Styles.daysInnerView]}>
    <View style={Styles.blackView} />
    <Text
     allowFontScaling={false}
     style={{
      color: Colors.black,
      fontFamily: FontFamily.poppinRegular,
      fontSize: 11
     }}>
     Current Day
    </Text>
   </View>
  </View>
 );
};
export default ScheduleLabel;
