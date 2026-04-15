import React from 'react';
import {
 Text,
 View,
 Image,
 StyleSheet,
 TouchableOpacity,
 TextInput,
 ScrollView
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../../Constants/Colors';
import { ABOUTICON } from '../../../Constants/Icons';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import FontFamily from '../../../Constants/FontFamily';

export default function AboutJob(props: any) {
 return (
  <ScrollView showsVerticalScrollIndicator={false}>
   <View>
    <View style={styles.mainView}>
     <View style={styles.borderViewStyle}>
      <Image style={styles.iconStyle} source={ABOUTICON} />
     </View>
     <Text allowFontScaling={false} style={styles.headingText}>
      About
     </Text>
     <View style={styles.lineStyle} />
    </View>
    <Text
     allowFontScaling={false}
     style={[styles.inputHeading, { marginTop: responsiveScreenHeight(1) }]}>
     Job Description
    </Text>
    <View style={styles.inputViewStyle}>
     <TextInput
      placeholder=""
      placeholderTextColor={Colors.pencilColor}
      multiline={true}
      allowFontScaling={false}
      style={styles.inputStyle}
      onChangeText={props?.onChangeDescription}
     />
    </View>
    <Text allowFontScaling={false} style={styles.inputHeading}>
     Key Responsibilties
    </Text>
    <View style={styles.inputViewStyle}>
     <TextInput
      placeholder=""
      placeholderTextColor={Colors.pencilColor}
      multiline={true}
      allowFontScaling={false}
      style={styles.inputStyle}
      onChangeText={props?.onChangeResponsibility}
     />
    </View>
    <View style={styles.bottomBtnView}>
     <TouchableOpacity onPress={props?.onPressBack} style={styles.cancelBtn}>
      <Text allowFontScaling={false} style={styles.cancelText}>
       Back
      </Text>
     </TouchableOpacity>
     <TouchableOpacity onPress={props?.onPressNext} style={styles.saveBtn}>
      <Text allowFontScaling={false} style={styles.saveText}>
       Next
      </Text>
     </TouchableOpacity>
    </View>
    <View style={{ height: responsiveScreenHeight(8) }} />
   </View>
  </ScrollView>
 );
}
const styles = StyleSheet.create({
 borderViewStyle: {
  width: moderateScale(36),
  height: moderateScale(36),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 50,
  borderColor: Colors.gray,
  borderWidth: 1.3,
  borderStyle: 'dashed'
 },
 mainView: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-around',
  padding: 3,
  width: responsiveScreenWidth(90),
  marginTop: responsiveScreenHeight(2),
  marginLeft: responsiveScreenWidth(2)
 },
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 18,
  marginLeft: responsiveScreenWidth(1)
 },
 inputHeading: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  top: responsiveScreenHeight(3),
  marginLeft: responsiveScreenWidth(7)
 },
 iconStyle: {
  width: moderateScale(18),
  height: moderateScale(20)
 },
 lineStyle: {
  height: 1,
  width: moderateScale(170),
  marginTop: responsiveScreenHeight(0.3),
  //   backgroundColor: Colors.gray
  borderColor: Colors.gray,
  borderWidth: 1.1,
  borderStyle: 'dashed'
 },

 circleBtnView: {
  width: moderateScale(148),
  height: moderateScale(45),
  flexDirection: 'row',
  justifyContent: 'space-between',
  backgroundColor: Colors.grayCard,
  borderRadius: 9,
  padding: 8,
  alignItems: 'center',
  marginTop: responsiveScreenHeight(1)
 },
 innerCircleBtnView: {
  width: moderateScale(22),
  height: moderateScale(22),
  borderRadius: 50,
  backgroundColor: Colors.gray,
  justifyContent: 'center',
  alignItems: 'center'
 },
 circleTextStyle: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 16
 },
 inputViewStyle: {
  width: moderateScale(320),
  padding: 5,
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: Colors.gray,
  borderRadius: 5,
  marginTop: responsiveScreenHeight(4),
  alignSelf: 'center'
 },
 inputStyle: {
  height: moderateScale(120),
  width: moderateScale(300),
  textAlignVertical: 'top',
  fontFamily: FontFamily.firaRegular,
  fontSize: 16,
  color: Colors.pencilColor,
  padding: 5
 },
 bottomBtnView: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: responsiveScreenWidth(70),
  alignSelf: 'flex-end',
  padding: 4,
  marginTop: responsiveScreenHeight(6)
 },
 cancelBtn: {
  padding: 11,
  width: moderateScale(100),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 9,
  backgroundColor: Colors.lightOrange
 },
 cancelText: {
  color: Colors.darkOrange,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 },
 saveBtn: {
  padding: 11,
  width: moderateScale(100),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 9,
  backgroundColor: Colors.darkOrange
 },
 saveText: {
  color: Colors.white,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 }
});
