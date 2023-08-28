import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 mainView: {
  width: '96%',
  padding: 15,
  backgroundColor: Colors.white,
  alignSelf: 'center',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexDirection: 'row',
  marginTop: '3%',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 12,
  borderRadius: 7
 },
 mainHeading: {
  fontFamily: FontFamily.poppinRegular,
  fontSize: 25,
  color: Colors.black
 },
 dateView: {
  fontFamily: FontFamily.poppinRegular,
  fontSize: 15,
  color: Colors.black
 },
 headerIcon: {
  width: moderateScale(95),
  height: moderateScale(95)
 },
 textWidth: {
  width: moderateScale(200)
 }
});
