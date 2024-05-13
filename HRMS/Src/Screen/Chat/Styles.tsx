import { Platform, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.white
 },
 listView: {
  width: '100%',
  padding: 8,
  justifyContent: 'space-around',
  alignItems: 'center',
  backgroundColor: Colors.white,
  margin: 5,
  alignSelf: 'center',
  flexDirection: 'row',
  //   shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  //   shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 0
 },
 imageView: {
  width: moderateScale(50),
  height: moderateScale(50),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  borderRadius: 40
  //   shadowColor: '#000',
  //   shadowOffset: { width: 0, height: 1 },
  //   shadowOpacity: 0.5,
  //   shadowRadius: 2,
  //   elevation: 5
 },
 arrowStyle: {
  width: moderateScale(12),
  height: moderateScale(9)
 },
 imageTextView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  width: moderateScale(105),
  alignItems: 'center',
  marginLeft: '-6%'
 },
 listIcon: {
  width: moderateScale(49),
  height: moderateScale(49)
 },
 headingText: {
  fontFamily: FontFamily.firaMedium,
  fontSize: 18,
  color: Colors.black
 },
 msgText: {
  fontFamily: FontFamily.firaRegular,
  fontSize: 12,
  color: Colors.pencilColor
 },
 badgeView: {
  width: moderateScale(70),
  padding: 5,
  justifyContent: 'center',
  alignItems: 'center'
 },
 badgeText: {
  fontSize: 12,
  fontFamily: FontFamily.firaRegular,
  color: Colors.pencilColor
 },
 btnMainView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '88%',
  alignItems: 'center',
  alignSelf: 'center'
 },
 chatBtn: {
  width: moderateScale(60),
  padding: 8,
  justifyContent: 'center',
  alignItems: 'center'
 },
 btnText: {
  fontSize: 20,
  fontFamily: FontFamily.medium,
  color: Colors.black
 },
 meetingBtn: {
  width: moderateScale(92),
  padding: 8,
  justifyContent: 'center',
  alignItems: 'center'
 },
 meetingView: {
  width: moderateScale(50),
  padding: 5,
  justifyContent: 'center',
  alignItems: 'center'
 },
 meetingText: {
  color: Colors.black,
  fontSize: 14,
  fontFamily: FontFamily.firaRegular
 },
 createBtn: {
  width: moderateScale(126),
  padding: 7,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.black,
  position: 'absolute',
  bottom: Platform.OS == 'android' ? 30 : 0,
  right: 14,
  borderRadius: 7
 },
 createText: {
  color: Colors.white,
  fontFamily: FontFamily.firaRegular,
  fontSize: 18
 }
});
