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

export default function BasicInfo(props: any) {
 const renderList = () => {
  return (
   <View style={styles.borderViewStyle}>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      E-mail:
     </Text>
     <View style={styles.textWidth}>
      <Text allowFontScaling={false} style={[styles.itemHeadingText]}>
       test@gmail.com
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Phone No.:
     </Text>
     <View style={styles.textWidth}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       +1234567890
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Gender:
     </Text>
     <View style={styles.textWidth}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Male
      </Text>
     </View>
    </View>
    <View style={{ height: moderateScale(8) }} />
   </View>
  );
 };
 return (
  <View>
   {props?.btnIndex == 1 && (
    <View>
     <View style={styles.headingView}>
      <AntDesign name="infocirlce" size={19} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.viewHeadingText}>
       Basic Info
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
  width: moderateScale(90),
  marginLeft: responsiveScreenWidth(4),
  marginTop: responsiveScreenHeight(2)
 },
 borderViewStyle: {
  borderWidth: 1,
  borderRadius: 7,
  borderColor: Colors.lightDarkOrange,
  alignSelf: 'center',
  width: responsiveScreenWidth(93),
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
  fontSize: 12
 },
 infoHeadingText: {
  fontFamily: FontFamily.firaMedium,
  color: Colors.black,
  fontSize: 13
 },
 infoHeadingView: {
  width: responsiveScreenWidth(100),
  justifyContent: 'space-between',
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: moderateScale(5),
  marginLeft: responsiveScreenWidth(5),
  padding: 7
 },
 textWidth: { width: moderateScale(190) }
});
