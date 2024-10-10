import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import {
 responsiveHeight,
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.grayBackground
 },
 topView: {
  width: '95%',
  padding: 1,
  justifyContent: 'center',
  alignSelf: 'center',
  backgroundColor: Colors.white,
  marginTop: '4%',
  borderRadius: 14
 },

 activityView: {
  width: responsiveScreenWidth(90),
  padding: 7,
  justifyContent: 'space-around',
  alignItems: 'center',
  flexDirection: 'row',
  alignSelf: 'center',
  marginLeft: '-5%'
 },
 mainView: {
  width: '100%',
  padding: 15,
  alignSelf: 'center',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexDirection: 'row',
  borderRadius: 7
 },
 mainHeading: {
  fontFamily: FontFamily.firaMedium,
  fontSize: 22,
  color: Colors.black
 },
 dateView: {
  fontFamily: FontFamily.firaRegular,
  fontSize: 14,
  color: Colors.pencilColor
 },
 headerIcon: {
  width: moderateScale(70),
  height: moderateScale(70),
  borderRadius: moderateScale(40)
 },
 textWidth: {
  width: moderateScale(210)
 },
 welcomeText: {
  color: Colors.lightDarkOrange,
  fontFamily: FontFamily.firaMedium,
  fontSize: 19,
  marginLeft: '7%'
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
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 18,
  left: responsiveScreenWidth(5),
  marginTop: '5%'
 },
 checkInView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: responsiveScreenWidth(100),
  alignItems: 'center',
  padding: 9,
  marginTop: moderateScale(1)
 },
 checkInnnerView: {
  backgroundColor: Colors.white,
  justifyContent: 'center',
  alignItems: 'center',
  width: responsiveScreenWidth(45),
  borderRadius: 20
 },
 checkInIcon: {
  width: moderateScale(47.4),
  height: moderateScale(41.6),
  right: responsiveScreenWidth(15),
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
 attendanceView: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignSelf: 'center',
  alignItems: 'center',
  width: responsiveScreenWidth(97),
  padding: 4,
  backgroundColor: Colors.white,
  borderRadius: 20,
  marginTop: '3%'
 },
 coloredView: {
  backgroundColor: Colors.lightBlue,
  justifyContent: 'center',
  alignItems: 'center',
  height: moderateScale(52),
  width: moderateScale(52),
  borderRadius: 36,
  marginTop: responsiveScreenHeight(2)
 },
 viewText: {
  color: Colors.blueCard,
  fontFamily: FontFamily.firaMedium,
  fontSize: 16
 },
 daysText: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 9
 },
 leaveBtn: {
  width: moderateScale(140),
  borderRadius: 11,
  height: moderateScale(33),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.btnGreen,
  top: moderateScale(4)
 },
 leaveText: {
  color: Colors.white,
  fontSize: 11,
  fontFamily: FontFamily.firaMedium
 },
 viewTextStyle: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 13
 },
 eventHeadingView: {
  width: responsiveScreenWidth(99),
  justifyContent: 'space-between',
  padding: 4,
  alignItems: 'center',
  flexDirection: 'row',
  alignSelf: 'center',
  top: 4
 },
 viewAll: {
  justifyContent: 'space-between',
  alignItems: 'center',
  flexDirection: 'row',
  width: moderateScale(90),
  marginTop: '3%'
 },
 eventView: {
  backgroundColor: Colors.white,
  marginTop: '3%',
  width: responsiveScreenWidth(97),
  borderRadius: 20,
  justifyContent: 'center',
  padding: 8,
  alignSelf: 'center'
 },
 eventMainView: {
  width: responsiveScreenWidth(95),
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  padding: 8,
  alignSelf: 'center'
 },
 eventImage: {
  width: moderateScale(50),
  height: moderateScale(50)
 },
 eventIcon: {
  width: moderateScale(25),
  height: moderateScale(25)
 },
 workIcon: {
  width: moderateScale(30),
  height: moderateScale(30)
 },
 eventTextView: {
  width: moderateScale(160),
  marginLeft: '5%'
 },
 eventMainHeading: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 12
 },
 eventDateText: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  fontSize: 10
 },
 eventBtn: {
  backgroundColor: Colors.blueCard,
  justifyContent: 'center',
  alignItems: 'center',
  width: moderateScale(138),
  height: responsiveHeight(4),
  borderRadius: 9
 },
 holidayView: {
  backgroundColor: Colors.white,
  justifyContent: 'center',
  alignItems: 'center',
  width: moderateScale(46),
  height: moderateScale(46),
  borderRadius: 30,
  borderWidth: 1,
  borderColor: Colors.gray,
  marginLeft: '1%'
 },
 holidayImage: {
  width: moderateScale(30),
  height: moderateScale(20),
  borderRadius: 30
 }
});
