import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 },
 addButton: {
  padding: 11,
  backgroundColor: Colors.darkOrange,
  borderRadius: 7,
  width: moderateScale(90),
  alignSelf: 'flex-end',
  right: moderateScale(16),
  marginTop: '5%',
  justifyContent: 'center',
  alignItems: 'center'
 },
 addButtonText: {
  color: Colors.white,
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
 },
 centeredView: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.darkOverlayColor
 },
 modalView: {
  width: responsiveScreenWidth(98),
  backgroundColor: 'white',
  borderRadius: 6,
  padding: 14,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: {
   width: 0,
   height: 2
  }
 },
 mainView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: responsiveScreenWidth(95),
  padding: 12,
  borderRadius: 7,
  alignSelf: 'center',
  backgroundColor: Colors.grayBackground,
  marginTop: '5%'
 }
});
