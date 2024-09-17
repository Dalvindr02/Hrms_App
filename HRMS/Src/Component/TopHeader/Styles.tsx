import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 mainView: {
  width: '100%',
  padding: 15,
  backgroundColor: Colors.white,
  alignSelf: 'center',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexDirection: 'row',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 1
 },
 mainHeading: {
  fontFamily: FontFamily.poppinRegular,
  fontSize: 25,
  color: Colors.black
 },
 dateView: {
  fontFamily: FontFamily.firaMedium,
  fontSize: 18,
  color: Colors.black,
  marginTop: '10%'
 },
 bellStyle: {
  width: moderateScale(34),
  height: moderateScale(34),
  bottom: moderateScale(18)
 },
 textWidth: {
  width: moderateScale(200),
  marginTop: '4%'
 },
 menuIcon: {
  width: moderateScale(23),
  height: moderateScale(23),
  right: moderateScale(5),
  tintColor: Colors.black
 },
 btnStyle: {
  backgroundColor: Colors.btnGreen,
  width: moderateScale(120),
  padding: 8,
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'flex-end'
 },
 btnView: {
  position: 'absolute',
  right: moderateScale(13),
  bottom: moderateScale(14)
 },
 btnText: {
  color: Colors.white,
  fontFamily: FontFamily.firaRegular,
  fontSize: 12
 }
});
