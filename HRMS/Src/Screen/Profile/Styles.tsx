import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.grayBackground
 },

 profileView: {
  width: moderateScale(130),
  height: moderateScale(130),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 1,
  alignSelf: 'center',
  marginTop: '6%',
  borderRadius: 100
 },
 nameText: {
  fontFamily: FontFamily.medium,
  fontSize: 21,
  color: Colors.black,
  textAlign: 'center'
 },
 mainInnerView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  alignSelf: 'flex-start',
  width: responsiveScreenWidth(47),
  padding: 8,
  marginLeft: '-3%'
 },
 iconStyle: {
  width: moderateScale(21),
  height: moderateScale(21)
 },
 languageIcon: {
  width: moderateScale(21),
  height: moderateScale(21)
 },
 mainView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: responsiveScreenWidth(91),
  padding: 8,
  marginTop: '3%'
 },
 downText: {
  fontFamily: FontFamily.poppinRegular,
  fontSize: 11,
  color: Colors.black,
  textAlign: 'center',
  top: 6
 },
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 12,
  marginLeft: '7%'
 },
 textStyle: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 16
 },
 btnStyle: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  width: moderateScale(170),
  padding: 13,
  backgroundColor: Colors.white,
  alignSelf: 'center',
  //   shadowColor: '#000',
  //   shadowOffset: { width: 0, height: 1 },
  //   shadowOpacity: 0.2,
  //   shadowRadius: 2,
  //   elevation: 5,
  borderRadius: 30,
  borderWidth: 1.5,
  borderColor: Colors.black,
  marginTop: '18%'
 },
 userIcon: {
  width: moderateScale(135),
  height: moderateScale(135),
  borderRadius: 70
 },
 btnText: {
  fontFamily: FontFamily.medium,
  fontSize: 17,
  color: 'red',
  textAlign: 'center'
 },
 backBtn: {
  padding: 8,
  justifyContent: 'center',
  alignSelf: 'flex-start',
  marginTop: '3%'
 },
 userView: {
  width: moderateScale(130),
  height: moderateScale(130),
  borderRadius: 70
 },
 nameIcon: {
  width: moderateScale(22),
  height: moderateScale(23),
  marginLeft: responsiveScreenWidth(4)
 },
 emailView: {
  flexDirection: 'row',
  padding: 5,
  width: '100%',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  marginLeft: '1%'
 },
 profileContainer: {
  width: responsiveScreenWidth(92),
  backgroundColor: Colors.white,
  alignSelf: 'center',
  borderRadius: 12,
  height: responsiveScreenHeight(66),
  marginTop: '3%'
 }
});
