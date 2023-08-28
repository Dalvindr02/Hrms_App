import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.white
 },
 topView: {
  width: '95%',
  padding: 7,
  justifyContent: 'center',
  alignSelf: 'center',
  backgroundColor: Colors.white,
  marginTop: '4%',
  borderRadius: 9,
  elevation: 4,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2
 },
 monthText: {
  color: Colors.black,
  fontSize: 20,
  fontFamily: FontFamily.latoRegular,
  marginLeft: '5%',
  marginTop: '3%'
 },
 activityView: {
  width: '100%',
  padding: 7,
  justifyContent: 'space-around',
  alignItems: 'center',
  flexDirection: 'row',
  alignSelf: 'center',
  marginTop: '5%'
 },
 coloredBox: {
  width: moderateScale(50),
  height: moderateScale(50),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.lightSkyBlue,
  borderRadius: 7
 },
 boxText: {
  color: Colors.black,
  fontSize: 14,
  fontFamily: FontFamily.latoRegular
 },
 boxHeadingText: {
  color: Colors.black,
  fontSize: 13,
  fontFamily: FontFamily.latoRegular,
  marginTop: '14%'
 },
 hoursText: {
  color: Colors.black,
  fontSize: 13,
  fontFamily: FontFamily.latoRegular
 },
 daysText: {
  color: Colors.black,
  fontSize: 13,
  fontFamily: FontFamily.latoRegular
 },
 lineStyle: {
  height: 1,
  width: '91%',
  backgroundColor: Colors.gray,
  alignSelf: 'center',
  marginTop: '5%'
 },
 scheduleView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '96%',
  alignItems: 'center',
  alignSelf: 'center',
  marginTop: '7%',
  marginLeft: '2%'
 },
 scheduleText: {
  color: Colors.black,
  fontSize: 16,
  fontFamily: FontFamily.latoRegular
 },
 upcomingHeading: {
  marginLeft: '5%',
  marginTop: '5%',
  color: Colors.black,
  fontSize: 17
 },
 upcomingView: {
  width: '97%',
  padding: 7,
  justifyContent: 'center',
  alignSelf: 'center',
  backgroundColor: Colors.white,
  marginTop: '4%',
  //  flexDirection: 'row',
  borderRadius: 9,
  elevation: 4,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2
 },
 upcomingColoredBox: {
  width: moderateScale(150),
  justifyContent: 'center',
  height: moderateScale(200),
  padding: 7,
  backgroundColor: Colors.aquaCard,
  borderRadius: 12
 },
 mainColoredView: {
  width: moderateScale(340),
  justifyContent: 'space-around',
  flexDirection: 'row',
  alignSelf: 'center',
  backgroundColor: Colors.white
 },
 dateText: {
  color: Colors.black,
  fontFamily: FontFamily.latoBlack,
  fontSize: 31
  //  marginTop: '2%'
 },
 augustText: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 19
 },
 independentText: {
  color: Colors.black,
  fontFamily: FontFamily.latoBlack,
  fontSize: 17,
  marginTop: moderateScale(20)
 },
 nationalHoliday: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 15,
  marginTop: moderateScale(20)
 }
});
