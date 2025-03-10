import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../../Constants/Colors';
import FontFamily from '../../../Constants/FontFamily';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.white
 },
 imageView: {
  width: moderateScale(130),
  height: moderateScale(130),
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  padding: 5,
  marginTop: responsiveScreenHeight(3)
 },
 imageStyle: {
  width: moderateScale(130),
  height: moderateScale(130),
  borderRadius: 80
 },
 imageTextView: {
  width: moderateScale(200),
  padding: 4,
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center'
 },
 nameText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 18
 },
 emailText: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.latoRegular,
  fontSize: 14
 },
 listViewStyle: {
  width: responsiveScreenWidth(100),
  padding: 9,
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  marginTop: '5%'
 },
 btnStyle: {
  borderRadius: 5,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 4,
  margin: 2
 },
 btnTextStyle: {
  fontFamily: FontFamily.firaMedium,
  fontSize: 10
 }
});
