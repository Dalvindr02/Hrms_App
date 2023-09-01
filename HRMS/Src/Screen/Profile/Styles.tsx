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
  marginTop: '2%',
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
 profileText: {
  marginLeft: '4%',
  top: 9,
  marginTop: '5%',
  fontFamily: FontFamily.poppinRegular,
  fontSize: 15
 },
 mapView: {
  width: '94%',
  //   height: '62%',
  padding: 2,
  alignSelf: 'center',
  //   justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 4,
  marginTop: '3%',
  borderRadius: 7
 },
 editView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '88%',
  alignItems: 'center',
  marginTop: '5%'
 },
 codeText: {
  top: 3,
  fontFamily: FontFamily.poppinRegular,
  fontSize: 13,
  marginLeft: '8%'
 },
 editIconView: {
  width: moderateScale(95),
  height: moderateScale(95),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 33
 },
 editImage: {
  width: moderateScale(90),
  height: moderateScale(90),
  borderRadius: 90
 },
 editBtn: {
  padding: 4,
  position: 'absolute',
  bottom: 0,
  right: 12
 },
 editIcon: {
  width: moderateScale(25),
  height: moderateScale(25)
 },
 textInputView: {
  width: '90%',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexDirection: 'row',
  borderRadius: 8,
  backgroundColor: '#F6F6F6',
  padding: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 2
 },
 inputStyle: {
  width: '80%',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 8,
  height: 45,
  marginLeft: '5%',
  fontFamily: FontFamily.poppinRegular,
  padding: 5
 },
 viewStyle: {
  width: '90%',
  justifyContent: 'center',
  //    alignItems: 'center',
  borderRadius: 8,
  backgroundColor: '#F6F6F6',
  height: moderateScale(55),
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 2,
  marginTop: '4%'
 },
 userText: {
  fontSize: 15,
  fontFamily: FontFamily.poppinRegular,
  color: Colors.black,
  marginLeft: '8%'
 },
 saveBtn: {
  width: moderateScale(130),
  padding: 10,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.green,
  marginTop: '10%',
  borderRadius: 8
 },
 saveText: {
  fontSize: 16,
  fontFamily: FontFamily.poppinRegular,
  color: Colors.white
 }
});
