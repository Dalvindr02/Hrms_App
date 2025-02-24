import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

export default StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: Colors.white
 },
 card: {
  width: responsiveScreenWidth(95),
  alignSelf: 'center',
  backgroundColor: Colors.white,
  borderRadius: 8,
  margin: 4,
  padding: 16,
  borderWidth: 1,
  borderColor: Colors.grayBackground
 },
 shiftName: {
  fontSize: 18,
  fontFamily: FontFamily.firaMedium,
  color: Colors.black
  //   marginLeft: '5%',
 },
 shiftTime: {
  fontSize: 14,
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular
 },
 daysContainer: {
  flexDirection: 'row',
  marginVertical: 8,
  margin: 5,
  alignSelf: 'flex-start',
  right: responsiveScreenWidth(3)
 },
 day: {
  padding: 6,
  marginRight: 4,
  margin: 6,
  borderRadius: 4,
  borderWidth: 1,
  textAlign: 'center',
  fontSize: 11,
  fontFamily: FontFamily.firaRegular
 },
 weekday: {
  borderColor: Colors.green,
  color: Colors.green,
  fontFamily: FontFamily.firaRegular
 },
 weekendDay: {
  borderColor: Colors.redCard,
  color: Colors.redCard,
  fontFamily: FontFamily.firaRegular
 },

 breaksContainer: {
  width: responsiveScreenWidth(88),
  borderRadius: 7,
  justifyContent: 'space-evenly',
  //   alignSelf: 'center',
  padding: 8,
  alignItems: 'center',
  backgroundColor: Colors.grayCard
 },
 breakRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 8,
  alignItems: 'center',
  width: responsiveScreenWidth(80)
  //   paddingHorizontal: 8 // Adds space between text and container
 },
 breakText: {
  fontSize: 14,
  fontFamily: FontFamily.firaRegular,
  color: Colors.pencilColor,
  flex: 1, // Ensures text adjusts dynamically
  marginHorizontal: 4, // Adds spacing between columns
  textAlign: 'center' // Centers the text inside the column
 },
 breakTimeText: {
  flex: 2 // Adjust width for time column
 },
 breakDurationText: {
  flex: 1 // Adjust width for duration column
 },
 sectionHeader: {
  fontSize: 16,
  fontFamily: FontFamily.firaMedium,
  color: Colors.black,
  marginTop: 16,
  marginBottom: 8
 },

 noAllowance: {
  fontSize: 14,
  color: '#666'
 },
 peopleContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 8
 },
 person: {
  width: 40,
  height: 40,
  borderRadius: 20,
  marginRight: 8,
  overflow: 'hidden'
 },
 personImage: {
  width: '100%',
  height: '100%',
  borderRadius: 20
 },
 placeholder: {
  backgroundColor: '#E0E0E0',
  justifyContent: 'center',
  alignItems: 'center',
  flex: 1
 },
 placeholderText: {
  fontSize: 14,
  color: '#333',
  fontWeight: 'bold'
 },
 moreButton: {
  justifyContent: 'center',
  alignItems: 'center',
  paddingLeft: 8
 },
 moreText: {
  fontSize: 14,
  color: '#4A90E2',
  fontWeight: 'bold'
 }
});
