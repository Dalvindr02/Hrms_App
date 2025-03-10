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
  backgroundColor: Colors.grayBackground
 },
 mainView: {
  width: '95%',
  backgroundColor: Colors.white,
  height: responsiveScreenHeight(63),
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
 textView: {
  top: moderateScale(22),
  width: '90%',
  justifyContent: 'space-between',
  flexDirection: 'row',
  alignSelf: 'center',
  padding: 2
 },
 btnView: {
  width: '97%',
  alignSelf: 'center',
  backgroundColor: Colors.listColor,
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginTop: '4%',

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
  borderWidth: 1.2,
  borderColor: Colors.gray,
  marginTop: '7%'
 },
 reasonInput: {
  width: moderateScale(300),
  height: moderateScale(55),
  fontFamily: FontFamily.poppinRegular,
  textAlignVertical: 'top',
  padding: 4,
  color: Colors.black,
  paddingLeft: 15,
  //   marginTop: '3%',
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
  marginTop: '15%'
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
 bottomView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  width: moderateScale(250),
  alignSelf: 'flex-end',
  padding: 5,
  marginTop: '10%'
 },
 unVerifyBtn: {
  justifyContent: 'center',
  alignItems: 'center',
  width: moderateScale(95),
  padding: 8,
  backgroundColor: Colors.lightOrange,
  //
  borderRadius: 15
 },
 verifyBtn: {
  justifyContent: 'center',
  alignItems: 'center',
  width: moderateScale(95),
  padding: 8,
  backgroundColor: Colors.lightGreen,
  borderRadius: 15
 },
 unVerifyText: {
  color: Colors.darkOrange,
  fontFamily: FontFamily.firaRegular,
  fontSize: 15
 },

 verifyText: {
  color: Colors.green,
  fontFamily: FontFamily.firaRegular,
  fontSize: 15
 },
 verifyView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: responsiveScreenWidth(90)
 },
 verifyHeadingText: {
  bottom: 10,
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 15,
  marginLeft: responsiveScreenWidth(6),
  marginTop: responsiveScreenHeight(3)
 },
 userContainer: {
  alignItems: 'center',
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: moderateScale(150),
  backgroundColor: Colors.white,
  padding: 10,
  borderRadius: 10,
  bottom: 1
 },
 userImage: {
  width: moderateScale(40),
  height: moderateScale(40),
  borderRadius: 40,
  marginBottom: 5
 },
 userName: {
  fontSize: 14,
  fontFamily: FontFamily.firaRegular,
  color: Colors.pencilColor
 },

 leaveTypeView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 4,
  width: moderateScale(125)
 },
 paidView: {
  padding: 7,
  borderRadius: 5,
  justifyContent: 'center',
  alignItems: 'center'
 },
 reasonHeading: {
  bottom: 10,
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 15,
  marginLeft: '6%',
  marginTop: '-3%'
 },
 informHeading: {
  bottom: 10,
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 15,
  marginLeft: '6%',
  marginTop: responsiveScreenHeight(4)
 }
});
