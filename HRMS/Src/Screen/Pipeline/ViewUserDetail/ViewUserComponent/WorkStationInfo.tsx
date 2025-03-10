import React, { useState } from 'react';
import { Image, StyleSheet } from 'react-native';
import { Text, View } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Colors from '../../../../Constants/Colors';
import FontFamily from '../../../../Constants/FontFamily';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
 DIRECTREPORTING,
 FINANCIAL,
 WORKSTATION
} from '../../../../Constants/Icons';

export default function WorkStationInfo(props: any) {
 const renderList = () => {
  return (
   <View style={styles.borderViewStyle}>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      E-mail:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       test@gmail.com
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Phone No.:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       +1234567890
      </Text>
     </View>
    </View>
    <View style={{ height: moderateScale(8) }} />
   </View>
  );
 };
 return (
  <View>
   {props?.btnIndex == 8 && (
    <View>
     <View style={styles.headingView}>
      <Image
       style={{ width: moderateScale(20), height: moderateScale(20) }}
       source={WORKSTATION}
      />
      <Text allowFontScaling={false} style={styles.viewHeadingText}>
       WorkStation Info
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
  width: moderateScale(142),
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
