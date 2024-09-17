import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../../Constants/Colors';
import FontFamily from '../../../Constants/FontFamily';
import { responsiveScreenHeight } from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.grayBackground
 },

 listContainer: {
  alignSelf: 'center',
  backgroundColor: Colors.grayBackground,
  height: responsiveScreenHeight(90),
  //   shadowColor: Colors.redCarmine,
  //   shadowOffset: { width: 0, height: 1 },
  //   shadowOpacity: 0.2,
  //   shadowRadius: 2,
  //   elevation: 8,
  //   borderRadius: 7,
  marginTop: '3%'
 },
 mainContainer: {
  width: '90%',
  padding: 7,
  backgroundColor: Colors.white,
  alignSelf: 'center',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexDirection: 'row',
  marginTop: '5%'
 },
 cardContainer: {
  // width: 300,
  alignSelf: 'center',
  flexDirection: 'row',
  justifyContent: 'space-between',
  margin: 7
 },
 textView: {
  width: moderateScale(168),
  padding: 12,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 1,
  borderRadius: 5
 },
 cardHeadingText: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaMedium,
  fontSize: 16,
  marginTop: '8%'
 },
 availableText: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 14
 },
 dText: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 15
 },
 cardInnerTextView: {
  width: moderateScale(130),
  justifyContent: 'space-between',
  alignItems: 'center',
  alignSelf: 'center',
  flexDirection: 'row',
  marginTop: '7%'
 },
 purpleView: {
  width: moderateScale(8),
  height: moderateScale(8),
  alignSelf: 'center',
  backgroundColor: Colors.darkPurple
 },
 cardText: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 10
 },
 applyBtn: {
  padding: 4,
  backgroundColor: '#3399FF',
  width: '98%',
  alignSelf: 'center',
  alignItems: 'center',
  marginTop: '10%',
  borderRadius: 3
 },
 btnText: {
  color: Colors.white,
  fontWeight: '600',
  fontSize: 12
 },
 offText: {
  color: Colors.black,
  fontSize: 11,
  textAlign: 'center'
 },
 cardImageStyle: {
  width: moderateScale(65),
  height: moderateScale(65),
  alignSelf: 'center',
  marginTop: '5%'
 },
 exploreBtn: {
  width: moderateScale(80),
  justifyContent: 'center',
  alignItems: 'center',
  padding: 5,
  backgroundColor: Colors.darkOrange,
  marginTop: '14%',
  borderRadius: 13
 },
 exploreText: {
  color: Colors.white,
  fontFamily: FontFamily.firaMedium,
  fontSize: 12
 },
 descriptionStyle: {
  fontFamily: FontFamily.firaMedium,
  fontSize: 11.5,
  color: Colors.pencilColor,
  marginTop: '4%',
  textAlign: 'center'
 }
});
