import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 addBtn: {
  padding: 10,
  width: moderateScale(120),
  borderRadius: 7,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.black
 },
 addBtnText: {
  color: Colors.white,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 16
 },
 daysView: {
  width: '90%',
  //   justifyContent: 'center',
  alignItems: 'center',
  //   flexDirection: 'row',
  padding: 12,
  alignSelf: 'flex-start',
  marginTop: '12%'
 },
 daysInnerView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: moderateScale(80),
  margin: 3,
  alignSelf: 'flex-start'
 },
 daysInnerText: {
  color: Colors.black,
  fontFamily: FontFamily.latoRegular,
  fontSize: 15
 },
 greenView: {
  width: moderateScale(8),
  height: moderateScale(8),
  borderRadius: 2,
  backgroundColor: Colors.calendarGreen
 },
 blackView: {
  width: moderateScale(8),
  height: moderateScale(8),
  borderRadius: 2,
  backgroundColor: Colors.black
 },
 redView: {
  width: moderateScale(8),
  height: moderateScale(8),
  borderRadius: 2,
  backgroundColor: Colors.redCarmine
 }
});
