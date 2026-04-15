import React from 'react';
import {
 Text,
 View,
 Image,
 StyleSheet,
 TouchableOpacity,
 ScrollView
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../../Constants/Colors';
import { DOCUMENT } from '../../../Constants/Icons';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import FontFamily from '../../../Constants/FontFamily';
import AntDesign from 'react-native-vector-icons/AntDesign';

export default function Document(props: any) {
 return (
  <ScrollView showsVerticalScrollIndicator={false}>
   <View>
    <View style={styles.mainView}>
     <View style={styles.borderViewStyle}>
      <Image style={styles.iconStyle} source={DOCUMENT} />
     </View>
     <Text allowFontScaling={false} style={styles.headingText}>
      Documents
     </Text>
     <View style={styles.lineStyle} />
    </View>
    <View style={styles.skillBtnStyle}>
     <TouchableOpacity style={styles.mainBtnStyle}>
      <AntDesign name="plus" size={16} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.btnTextStyle}>
       Essential For Loi
      </Text>
     </TouchableOpacity>
     <TouchableOpacity style={styles.mainBtnStyle}>
      <AntDesign name="plus" size={16} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.btnTextStyle}>
       Essential For Onboarding
      </Text>
     </TouchableOpacity>
    </View>
    <View style={{ height: responsiveScreenHeight(36) }} />
    <View style={styles.bottomBtnView}>
     <TouchableOpacity onPress={props?.onPressBack} style={styles.cancelBtn}>
      <Text allowFontScaling={false} style={styles.cancelText}>
       Back
      </Text>
     </TouchableOpacity>
     <TouchableOpacity onPress={props?.onPressNext} style={styles.saveBtn}>
      <Text allowFontScaling={false} style={styles.saveText}>
       Submit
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
 skillBtnStyle: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: responsiveScreenHeight(2),
  width: moderateScale(320),
  padding: 7,
  alignSelf: 'center'
 },
 mainBtnStyle: {
  width: moderateScale(140),
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  backgroundColor: Colors.grayCard,
  borderRadius: 9,
  padding: 8
 },
 btnTextStyle: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 },
 iconStyle: {
  width: moderateScale(17),
  height: moderateScale(17)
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
