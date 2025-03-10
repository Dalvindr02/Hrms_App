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
import Entypo from 'react-native-vector-icons/Entypo';
import { WORKINFO } from '../../../../Constants/Icons';

export default function WorkInfo(props: any) {
 const renderList = () => {
  return (
   <View style={styles.borderViewStyle}>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Department:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       information technology
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Designation:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Sr.Developer
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Role:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Developer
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
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Shift:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Morning 8:00am-5:15pm
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Employee Type:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Full Time
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Employee Status:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       Active
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      DOJ:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       00
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      DOC:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       00
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Current Exp:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       00
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Total Exp:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       00
      </Text>
     </View>
    </View>
    <View style={styles.infoHeadingView}>
     <Text allowFontScaling={false} style={styles.infoHeadingText}>
      Current Package:
     </Text>
     <View style={{ width: moderateScale(170) }}>
      <Text allowFontScaling={false} style={styles.itemHeadingText}>
       00
      </Text>
     </View>
    </View>
    <View style={{ height: moderateScale(8) }} />
   </View>
  );
 };
 return (
  <View>
   {props?.btnIndex == 2 && (
    <View>
     <View style={[styles.headingView]}>
      <Image
       style={{ width: moderateScale(17), height: moderateScale(17) }}
       source={WORKINFO}
      />
      <Text allowFontScaling={false} style={styles.viewHeadingText}>
       Work Info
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
