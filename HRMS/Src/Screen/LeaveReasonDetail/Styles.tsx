import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.white
 },
 mainView: {
  width: '100%',
  justifyContent: 'center',
  backgroundColor: Colors.white,
  alignSelf: 'center',
  alignItems: 'center',
  padding: 8,
  marginTop: '5%',
  borderRadius: 6,
  elevation: 4,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2
 },
 listView: {
  width: '90%',
  height: moderateScale(350)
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
  height: moderateScale(70),
  top: '1%'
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
  backgroundColor: Colors.gray,
  alignSelf: 'center',
  marginTop: '8%'
 }
});
