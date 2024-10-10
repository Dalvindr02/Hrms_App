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
 eventView: {
  backgroundColor: Colors.white,
  marginTop: '3%',
  width: responsiveScreenWidth(97),
  height: responsiveScreenHeight(66),
  borderRadius: 9,
  justifyContent: 'center',
  padding: 8,
  alignSelf: 'center'
 },
 eventMainView: {
  //   backgroundColor: Colors.white,
  width: responsiveScreenWidth(95),
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  padding: 8,
  alignSelf: 'center',
  margin: 6
 },
 eventImage: {
  width: moderateScale(50),
  height: moderateScale(50)
 },
 eventTextView: {
  width: moderateScale(160),
  marginLeft: '5%'
 },
 eventMainHeading: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
 },
 eventDateText: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  fontSize: 12
 },
 eventImageStyle: {
  width: moderateScale(50),
  height: moderateScale(50),
  borderRadius: 30
 },
 eventBtn: {
  backgroundColor: Colors.blueCard,
  justifyContent: 'center',
  alignItems: 'center',
  width: moderateScale(115),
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
 },
 eventIcon: {
  width: moderateScale(25),
  height: moderateScale(25)
 },
 workIcon: {
  width: moderateScale(30),
  height: moderateScale(30)
 },
 leaveText: {
  color: Colors.white,
  fontSize: 11,
  fontFamily: FontFamily.firaMedium
 }
});
