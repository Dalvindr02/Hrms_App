import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import { responsiveScreenHeight } from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.grayBackground
 },
 mainView: {
  width: '95%',
  backgroundColor: Colors.white,
  height: responsiveScreenHeight(66),
  padding: 7,
  borderRadius: 8,
  alignSelf: 'center',
  marginTop: '4%',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 1
 },
 btnView: {
  width: '97%',
  alignSelf: 'center',
  backgroundColor: Colors.listColor,
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginTop: '4%',
  //   shadowColor: '#000',
  //   shadowOffset: { width: 0, height: 1 },
  //   shadowOpacity: 0.1,
  //   shadowRadius: 2,
  //   elevation: 1,
  borderRadius: 23
 },
 leaveBtn: {
  height: moderateScale(50),
  justifyContent: 'center',
  alignItems: 'center',
  width: moderateScale(160),
  borderRadius: 25
 },
 leaveBtnText: {
  fontFamily: FontFamily.poppinRegular,
  fontSize: 15
 },
 dateMainView: {
  width: '97%',
  alignSelf: 'center',
  backgroundColor: Colors.white,
  flexDirection: 'row',
  justifyContent: 'space-between',
  padding: 7,
  marginTop: '6%'
 },
 startDateBtn: {
  width: moderateScale(140),
  borderColor: Colors.gray,
  borderWidth: 1,
  justifyContent: 'space-around',
  flexDirection: 'row',
  alignItems: 'center',
  height: moderateScale(45),
  borderRadius: 7
 },
 dateText: {
  color: Colors.black,
  fontSize: 12,
  fontFamily: FontFamily.poppinRegular
 },
 dateIcon: {
  width: moderateScale(17),
  height: moderateScale(17),
  tintColor: Colors.black
 },
 typeDaysView: {
  width: '97%',
  alignSelf: 'center',
  backgroundColor: Colors.white,
  flexDirection: 'row',
  justifyContent: 'space-between',
  padding: 7,
  marginTop: '6%'
 },
 typeBtn: {
  width: moderateScale(140),
  borderColor: Colors.gray,
  borderWidth: 1,
  justifyContent: 'space-around',
  flexDirection: 'row',
  alignItems: 'center',
  height: moderateScale(45),
  borderRadius: 7
 },
 typeText: {
  color: Colors.black,
  fontSize: 16,
  fontFamily: FontFamily.poppinRegular
 },
 totalBtn: {
  width: moderateScale(140),
  borderColor: Colors.gray,
  borderWidth: 1,
  justifyContent: 'center',
  flexDirection: 'row',
  alignItems: 'center',
  height: moderateScale(45),
  borderRadius: 7
 },
 totalText: {
  color: Colors.black,
  fontSize: 16,
  fontFamily: FontFamily.poppinRegular
 },
 reasonView: {
  width: moderateScale(310),
  alignSelf: 'center',
  borderRadius: 7,
  borderWidth: 1,
  borderColor: Colors.gray,
  marginTop: '7%'
 },
 reasonInput: {
  width: moderateScale(300),
  height: moderateScale(70),
  fontFamily: FontFamily.poppinRegular,
  textAlignVertical: 'top',
  padding: 1,
  paddingLeft: 15,
  marginTop: '3%',
  backgroundColor: Colors.white,
  alignSelf: 'center'
 },
 adjustText: {
  marginLeft: '6%',
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 16,
  marginTop: '8%'
 },
 toggleView: {
  width: '35%',
  alignSelf: 'flex-start',
  marginLeft: '5%',
  backgroundColor: Colors.listColor,
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginTop: '4%',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 1,
  borderRadius: 23,
  alignItems: 'center',
  height: moderateScale(40)
 },
 toggleBtn: {
  height: moderateScale(40),
  justifyContent: 'center',
  alignItems: 'center',
  width: moderateScale(60),
  borderRadius: 25
 },
 toggleText: {
  fontFamily: FontFamily.latoRegular,
  fontSize: 15
 },
 applyBtn: {
  padding: moderateScale(12),
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  width: moderateScale(140),
  backgroundColor: Colors.btnGreen,
  borderRadius: 25,
  marginTop: '7%'
 },
 profileView: {
  width: moderateScale(130),
  height: moderateScale(130),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 1,
  alignSelf: 'center',
  marginTop: '6%',
  borderRadius: 100
 },
 userView: {
  width: moderateScale(130),
  height: moderateScale(130),
  borderRadius: 70
 },
 applyText: {
  color: Colors.white,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 15
 },
 sickText: {
  fontSize: 17,
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  marginLeft: '5%',
  marginTop: '7%'
 },
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 17,
  marginLeft: '5%',
  marginTop: '8%'
 },
 btnMainView: {
  flexDirection: 'row',
  alignSelf: 'center',
  alignItems: 'center',
  justifyContent: 'space-around',
  width: '100%'
 },
 dropdown: {
  //   height: moderateScale(42),
  width: moderateScale(138),
  borderColor: Colors.gray,
  borderWidth: 0.5,
  borderRadius: 8,
  paddingHorizontal: 8,
  flexDirection: 'row'
 },
 icon: {
  marginRight: 5
 },
 label: {
  position: 'absolute',
  backgroundColor: 'white',
  left: 22,
  top: 8,
  zIndex: 999,
  paddingHorizontal: 8,
  fontSize: 14
 },
 placeholderStyle: {
  fontSize: 16,
  color: Colors.black
 },
 selectedTextStyle: {
  fontSize: 13,
  fontFamily: FontFamily.firaRegular,
  color: Colors.black
 },
 iconStyle: {
  width: moderateScale(25),
  height: moderateScale(25),
  color: Colors.black,
  right: 7
 },
 inputSearchStyle: {
  height: 40,
  fontSize: 16,
  color: Colors.black
 },
 dropdownButtonStyle: {
  width: 200,
  height: 50,
  backgroundColor: '#E9ECEF',
  borderRadius: 12,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 12
 },
 dropdownButtonTxtStyle: {
  flex: 1,
  fontSize: 13,
  fontFamily: FontFamily.firaRegular,
  color: Colors.black
 },
 dropdownButtonArrowStyle: {
  fontSize: 28
 },
 dropdownButtonIconStyle: {
  fontSize: 28,
  marginRight: 8
 },
 dropdownMenuStyle: {
  backgroundColor: Colors.white,
  borderRadius: 8
 },
 dropdownItemStyle: {
  width: '100%',
  flexDirection: 'row',
  backgroundColor: Colors.white,
  paddingHorizontal: 12,
  justifyContent: 'center',
  alignItems: 'center',
  paddingVertical: 8
 },
 dropdownItemTxtStyle: {
  flex: 1,
  fontSize: 16,
  fontFamily: FontFamily.firaRegular,
  color: Colors.black
 },
 dropdownItemIconStyle: {
  fontSize: 28,
  marginRight: 8
 }
});
