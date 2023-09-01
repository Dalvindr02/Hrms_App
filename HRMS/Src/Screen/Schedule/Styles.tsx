import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 container: {
  flex: 1,
  //   alignItems: 'center',
  backgroundColor: Colors.white
 },
 topView: {
  width: '95%',
  padding: 22,
  justifyContent: 'space-between',
  flexDirection: 'row',
  backgroundColor: Colors.white,
  alignSelf: 'center',
  alignItems: 'center',
  marginTop: '5%',
  borderRadius: 8,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 4
 },
 headingText: {
  fontFamily: FontFamily.italic,
  fontSize: 40,
  color: Colors.black
 },
 imageView: {
  width: moderateScale(105),
  height: moderateScale(105),
  justifyContent: 'center',
  alignItems: 'center',
  borderColor: Colors.black,
  borderWidth: 4,
  borderRadius: 70,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 4,
  backgroundColor: Colors.white
 },
 imageStyle: {
  width: moderateScale(102),
  height: moderateScale(102),
  alignSelf: 'center'
 },
 workspaceView: {
  width: '95%',
  justifyContent: 'center',
  alignSelf: 'center',
  borderWidth: 1.5,
  borderColor: Colors.gray,
  borderRadius: 11,
  marginTop: '3%'
 },
 mapIcon: {
  width: moderateScale(300),
  height: moderateScale(130),
  alignSelf: 'center',
  borderRadius: 12,
  marginTop: '4%'
 },
 mapView: {
  width: '94%',
  //   height: '74%',
  padding: 5,
  alignSelf: 'center',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  backgroundColor: Colors.white,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 4,
  marginTop: '4%',
  borderRadius: 7
 },
 profileText: {
  marginLeft: '4%',
  top: 9,
  marginTop: '5%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 17,
  color: Colors.black
 },
 logoutText: {
  fontFamily: FontFamily.poppinRegular,
  color: Colors.brown,
  fontSize: 19,
  textDecorationColor: Colors.brown,
  textDecorationLine: 'underline'
 },
 workText: {
  textAlign: 'left',
  marginLeft: '6%',
  marginTop: '3%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 13,
  color: 'darkgray'
 },
 maxxText: {
  textAlign: 'left',
  marginLeft: '6%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 17,
  color: Colors.black
 },
 addressText: {
  textAlign: 'left',
  marginLeft: '6%',
  marginTop: '2%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 12,
  color: Colors.black
 },
 checkText: {
  textAlign: 'left',
  marginLeft: '6%',
  marginTop: '12%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 17,
  color: Colors.black
 },
 officeText: {
  textAlign: 'left',
  marginLeft: '6%',
  marginTop: '1%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 17,
  color: Colors.black
 },
 dateText: {
  textAlign: 'center',
  marginTop: '12%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 17,
  color: Colors.black
 },
 addBtnView: {
  position: 'absolute',
  bottom: 15,
  alignSelf: 'flex-end',
  right: 16
 },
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
