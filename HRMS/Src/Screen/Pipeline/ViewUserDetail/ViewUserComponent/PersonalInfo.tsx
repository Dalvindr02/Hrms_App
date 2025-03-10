import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Colors from '../../../../Constants/Colors';
import FontFamily from '../../../../Constants/FontFamily';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function PersonalInfo(props: any) {
 const renderList = () => {
  return (
   <View style={styles.borderViewStyle}>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      D.O.B:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       11-11-2000
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Gender:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Male
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Age:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       21
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Marital Status:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Married
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Location:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Chandigarh
      </Text>
     </View>
    </View>
    <View style={{ height: moderateScale(8) }} />
   </View>
  );
 };
 return (
  <View>
   {props?.btnIndex == 3 && (
    <View>
     <View style={styles.headingView}>
      <Ionicons name="person" size={19} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.viewHeadingText}>
       Personal Info
      </Text>
     </View>

     {renderList()}
    </View>
   )}
  </View>
 );
}

const styles = StyleSheet.create({
 headingView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  padding: 4,
  width: moderateScale(120),
  marginLeft: responsiveScreenWidth(4),
  marginTop: responsiveScreenHeight(2)
 },
 borderViewStyle: {
  borderWidth: 1,
  borderRadius: 7,
  borderColor: Colors.lightDarkOrange,
  alignSelf: 'center',
  width: responsiveScreenWidth(97),
  marginTop: 8
 },
 viewHeadingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 16,
  marginLeft: responsiveScreenWidth(4)
 },
 itemHeadingText: {
  fontFamily: FontFamily.firaRegular,
  color: Colors.pencilColor,
  fontSize: 13
 },
 infoHeadingText: {
  fontFamily: FontFamily.firaMedium,
  color: Colors.black,
  fontSize: 14
 },
 infoHeadingView: {
  width: responsiveScreenWidth(100),
  justifyContent: 'space-between',
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: moderateScale(5),
  marginLeft: responsiveScreenWidth(5),
  padding: 7
 }
});
