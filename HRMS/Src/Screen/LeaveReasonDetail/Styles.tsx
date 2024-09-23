import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import {
 responsiveHeight,
 responsiveScreenHeight
} from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.grayBackground
 },
 mainView: {
  width: '95%',
  justifyContent: 'center',
  backgroundColor: Colors.white,
  alignSelf: 'center',
  height: responsiveScreenHeight(66),
  alignItems: 'center',
  padding: 2,
  marginTop: '3%',
  borderRadius: 20
 },
 listView: {
  width: '90%',
  height: responsiveScreenHeight(64)
 },
 applyBtn: {
  width: '99%',
  padding: 12,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.black,
  borderRadius: 13
 },
 listContainer: {
  width: '100%',
  justifyContent: 'space-around',
  alignSelf: 'flex-start',
  alignItems: 'center',
  flexDirection: 'row',
  marginTop: '3%'
 },
 imageStyle: {
  width: moderateScale(62),
  height: moderateScale(62),
  borderRadius: 50,
  bottom: moderateScale(9)
  //   top: '1%',
  //   marginLeft: '1%'
 },
 textView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: moderateScale(140)
 },
 itemHeadingText: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 16
 },
 paidView: {
  alignItems: 'center',
  width: moderateScale(55),
  backgroundColor: Colors.greenCard,
  height: moderateScale(16),
  borderRadius: 4,
  left: 5
 },
 paidText: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 12
 },
 itemFooter: {
  height: moderateScale(1),
  width: '99%',
  backgroundColor: Colors.lineColor,
  alignSelf: 'center',
  marginTop: '8%'
 },
 approveBtn: {
  width: moderateScale(65),
  padding: 4,
  borderRadius: 4,
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center'
  //   backgroundColor: 'green'
 },
 approveBtnText: {
  color: Colors.white,
  fontFamily: FontFamily.firaMedium,
  fontSize: 11
 },
 dotView: {
  width: moderateScale(8),
  height: moderateScale(8),
  borderRadius: 20
 },
 btnView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  width: moderateScale(180),
  padding: 3
 },
 paidText2: {
  fontSize: 15,
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  marginTop: '1%'
 },
 noTextStyle: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
 },
 noDataView: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center'
 },
 verifyBtn: {
  backgroundColor: Colors.black,
  justifyContent: 'space-evenly',
  alignItems: 'center',
  padding: 5,
  borderRadius: 8,
  width: moderateScale(100),
  flexDirection: 'row'
 },
 verifyBtnText: {
  color: Colors.white,
  fontFamily: FontFamily.medium,
  fontSize: 14,
  bottom: 1
 }
});
