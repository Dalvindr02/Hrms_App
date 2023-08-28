import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 container: {
  flex: 1,
  alignItems: 'center',
  backgroundColor: Colors.listColor
 },
 topView: {
  alignSelf: 'flex-start',
  marginLeft: '2%',
  marginTop: '3%',
  width: '100%',
  backgroundColor: Colors.listColor,
  padding: 5
 },
 logoStyle: {
  width: moderateScale(130),
  height: moderateScale(130),
  marginTop: '5%'
 },
 inputViewStyle: {
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  marginTop: '8%'
 },
 inputStyle: {
  width: '80%',
  height: moderateScale(52),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  borderRadius: 8,
  padding: 5,
  paddingLeft: 20,
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 14,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 1
 },
 btnStyle: {
  width: moderateScale(140),
  padding: 13,
  borderRadius: 7,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.black
 },
 btnText: {
  fontFamily: FontFamily.poppinRegular,
  color: Colors.white,
  fontSize: 14
 },
 focusInputStyle: {
  borderWidth: 3,
  borderColor: Colors.black,
  padding: 5,
  width: '80%',
  height: moderateScale(52),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  borderRadius: 8,
  paddingLeft: 20,
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 14,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 2
 }
});
