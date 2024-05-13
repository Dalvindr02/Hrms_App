import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import { responsiveHeight } from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  //   alignItems: 'center',
  backgroundColor: Colors.white
 },
 loaderStyle: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white
 },
 topView: {
  height: responsiveHeight(13)
 },
 logoStyle: {
  width: moderateScale(130),
  height: moderateScale(130),
  marginTop: '8%',
  alignSelf: 'center'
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
  borderWidth: 0.9,
  borderColor: Colors.gray,
  paddingLeft: 20,
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 14,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.1,
  shadowRadius: 1,
  elevation: 0.2
 },
 btnStyle: {
  width: moderateScale(140),
  padding: 13,
  borderWidth: 2,
  borderRadius: 7,
  justifyContent: 'center',
  alignSelf: 'center',
  alignItems: 'center',
  backgroundColor: Colors.black
 },
 btnText: {
  fontFamily: FontFamily.firaRegular,
  color: Colors.white,
  fontSize: 16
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
 },
 inputView: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  width: '80%',
  backgroundColor: Colors.white,
  alignSelf: 'center',
  borderWidth: 0.9,
  borderColor: Colors.gray,
  borderRadius: 7,
  marginTop: '5%'
 }
});
