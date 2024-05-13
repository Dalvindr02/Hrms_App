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
 welcomeText: {
  color: Colors.darkOrange,
  fontFamily: FontFamily.firaMedium,
  fontSize: 19,
  marginLeft: '7%',
  marginTop: '9%'
 },
 dayText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 16,
  marginLeft: '7%'
 },
 dateText: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  fontSize: 16
 },
 checkInView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: responsiveScreenWidth(100),
  alignItems: 'center',
  padding: 12,
  marginTop: moderateScale(20)
 },
 checkInnnerView: {
  backgroundColor: Colors.white,
  justifyContent: 'center',
  alignItems: 'center',
  width: responsiveScreenWidth(43),
  borderRadius: 20
 },
 checkInIcon: {
  width: moderateScale(47.4),
  height: moderateScale(41.6),
  right: responsiveScreenWidth(14),
  marginTop: moderateScale(5)
 },
 checkInText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 14
 },
 checkInTime: {
  color: Colors.green,
  fontFamily: FontFamily.firaMedium,
  fontSize: 20
 },
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 18,
  marginLeft: '5%',
  marginTop: '2%'
 },
 staticsView: {
  width: responsiveScreenWidth(92),
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 6,
  backgroundColor: Colors.white,
  borderRadius: 18,
  marginTop: '2%'
 },
 staticsInnerView: {
  width: responsiveScreenWidth(85),
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 5,
  alignSelf: 'center',
  flexDirection: 'row',
  marginTop: '5%'
 },
 titleText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
 },
 staticsMainView: {
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center'
 },
 circleStyle: {
  width: moderateScale(22),
  height: moderateScale(22),
  backgroundColor: Colors.lightDarkOrange,
  borderRadius: 20
 },
 lineStyle: {
  height: responsiveScreenHeight(8),
  width: moderateScale(5),
  backgroundColor: Colors.lightDarkOrange
 },
 timeText: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  fontSize: 13
 },
 checkInTextStyle: {
  justifyContent: 'center',
  margin: 5,
  marginLeft: moderateScale(15)
 },
 listView: {
  alignSelf: 'flex-start',
  height: responsiveScreenHeight(38),
  marginTop: '5%',
  marginLeft: '9%'
 }
});
