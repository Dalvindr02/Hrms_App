import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Colors from '../../../Constants/Colors';
import FontFamily from '../../../Constants/FontFamily';
import { moderateScale } from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';

export default function ActionButton(props: any) {
 const [dropdownVisible, setDropdownVisible] = useState(false);
 const [buttonPosition, setButtonPosition] = useState<any>({ x: 0, y: 0 });

 // Handle the dropdown toggle
 const toggleDropdown = () => {
  setDropdownVisible(!dropdownVisible);
 };

 // Save the button's position when it is rendered
 const onButtonLayout = (event: {
  nativeEvent: { layout: { x: any; y: any; height: any } };
 }) => {
  const { x, y, height } = event.nativeEvent.layout;
  setButtonPosition({ x, y, height });
 };

 // Handle button clicks (Save, Cancel, More)
 const handleButtonClick = (button: string) => {
  Alert.alert(`${button} clicked`);
  setDropdownVisible(false); // Close the dropdown after click
 };

 return (
  <View style={styles.container}>
   {/* Button to toggle the dropdown */}
   <TouchableOpacity
    activeOpacity={0.6}
    style={styles.dropdownButton}
    onPress={props?.onPressAction}
    onLayout={onButtonLayout} // Capture the layout of the button
   >
    <Text style={styles.buttonText}>Action</Text>
    <SimpleLineIcons
     name={props?.iconPress == true ? 'arrow-up' : 'arrow-down'}
     size={15}
     color={Colors.white}
     style={{ fontSize: 17, fontFamily: FontFamily.medium }}
    />
   </TouchableOpacity>

   {/* Dropdown menu */}
   {props?.dropdownVisible && (
    <View style={[styles.dropdown]}>
     <TouchableOpacity
      style={[styles.dropdownItem]}
      onPress={props?.onPressApprove}>
      <Text style={[styles.dropdownItemText]}>Approve</Text>
     </TouchableOpacity>
     <TouchableOpacity
      style={[styles.dropdownItem]}
      onPress={props?.onPressDisApprove}>
      <Text style={styles.dropdownItemText}>Disapprove</Text>
     </TouchableOpacity>
     <TouchableOpacity
      style={[styles.dropdownItem]}
      onPress={props?.onPressConditionally}>
      <Text style={styles.dropdownItemText}>Conditionally </Text>
     </TouchableOpacity>
    </View>
   )}
  </View>
 );
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center'
 },
 dropdownButton: {
  backgroundColor: Colors.green,
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignSelf: 'flex-end',
  paddingVertical: 10,
  width: moderateScale(170),
  borderRadius: 12,
  right: responsiveScreenWidth(3),
  alignItems: 'center'
 },
 buttonText: {
  color: 'white',
  fontSize: 16
 },
 dropdown: {
  backgroundColor: Colors.white,
  justifyContent: 'center',
  borderRadius: 5,
  width: moderateScale(170),
  padding: 4,
  alignSelf: 'flex-end',
  right: responsiveScreenWidth(3),
  //   borderWidth: 1,
  borderColor: Colors.grayBackground
 },
 dropdownItem: {
  paddingVertical: 8,
  paddingHorizontal: 20,
  marginTop: '1%',
  borderRadius: 3,
  backgroundColor: '#DCDCDC'
 },
 dropdownItemText: {
  fontSize: 15,
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  textAlign: 'center'
 }
});
