import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Text, View, Image } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Colors from '../../../../Constants/Colors';
import FontFamily from '../../../../Constants/FontFamily';
import { REACHOUT } from '../../../../Constants/Icons';

export default function ReachOutInfo(props: any) {
 const renderList = () => {
  return (
   <View style={styles.borderViewStyle}>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Personal Contact No.:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       +1234567890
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
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Emergency Contact No.:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       +1234567890
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Current Address:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Chandigarh
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Permanent Address:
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
   {props?.btnIndex == 6 && (
    <View>
     <View style={styles.headingView}>
      <Image
       style={{ width: moderateScale(20), height: moderateScale(20) }}
       source={REACHOUT}
      />
      <Text allowFontScaling={false} style={styles.viewHeadingText}>
       Reach Out Info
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
  width: moderateScale(130),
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
