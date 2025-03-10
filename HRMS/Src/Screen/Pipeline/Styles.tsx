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
  padding: 16,
  backgroundColor: '#f0f4f8'
 },
 card: {
  flexDirection: 'row',
  backgroundColor: Colors.white,
  padding: 16,
  width: responsiveScreenWidth(95),
  alignSelf: 'center',
  margin: 5,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: Colors.grayBackground
 },
 leftSection: {
  alignItems: 'center',
  marginRight: 16,
  marginTop: '2%'
 },
 statusView: {
  width: moderateScale(90),
  flexDirection: 'row',
  alignItems: 'center',
  padding: 3,
  borderRadius: 4,
  left: responsiveScreenWidth(2)
 },
 image: {
  width: 80,
  height: 80,
  borderRadius: 40,
  marginBottom: 8
 },
 name: {
  fontSize: 18,
  fontFamily: FontFamily.firaMedium,
  color: Colors.black
 },
 statusTextStyle: {
  left: responsiveScreenWidth(2),
  fontFamily: FontFamily.firaMedium,
  fontSize: 13
 },
 jobProfile: {
  fontSize: 14,
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  textAlign: 'center'
 },
 rightSection: {
  flex: 1,
  justifyContent: 'space-between',
  right: 4,
  bottom: responsiveScreenHeight(1)
  //   marginTop: '8%'
 },
 infoRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  //   marginBottom: 6,
  width: moderateScale(190)
 },
 label: {
  fontSize: 14,
  color: Colors.black,
  fontFamily: FontFamily.firaMedium
 },
 value: {
  fontSize: 14,
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular
 },
 circleStyle: {
  height: moderateScale(9),
  width: moderateScale(9),
  borderRadius: 20
 },
 button: {
  borderRadius: 7,
  borderWidth: 1,
  borderColor: Colors.black,
  height: moderateScale(45),
  width: moderateScale(60),
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: '9%',
  alignSelf: 'flex-start'
 },
 buttonText: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 12
 }
});
