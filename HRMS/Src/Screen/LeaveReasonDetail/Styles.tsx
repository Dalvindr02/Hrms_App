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
  height: responsiveScreenHeight(63),
  alignItems: 'center',
  padding: 2,
  marginTop: '5%',
  borderRadius: 20
 },
 listView: {
  width: '90%',
  height: responsiveScreenHeight(62)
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
  width: moderateScale(70),
  height: moderateScale(70)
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
 }
});
