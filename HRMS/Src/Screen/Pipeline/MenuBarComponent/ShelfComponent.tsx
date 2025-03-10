import React from 'react';
import { Text, View, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontFamily from '../../../Constants/FontFamily';
import Colors from '../../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

import { TextInput } from 'react-native-gesture-handler';
export default function ShelfComponent(props: any) {
 return (
  <View>
   <Modal animationType="fade" transparent={true} visible={props?.modalVisible}>
    <View style={styles.centeredView}>
     <View style={styles.modalView}>
      <View style={{ alignSelf: 'center' }}>
       <Text allowFontScaling={false} style={styles.mainHeadingText}>
        Reason For Shelf
       </Text>
      </View>
      <View style={styles.lineStyle} />
      <View style={styles.crossView}>
       <TouchableOpacity onPress={props?.onPress} activeOpacity={0.5}>
        <Entypo name="cross" size={30} color={Colors.redCard} />
       </TouchableOpacity>
      </View>

      <View>
       <View style={{ alignSelf: 'flex-start', marginLeft: '1%' }}>
        <Text allowFontScaling={false} style={styles.headingText}>
         Reason For Shelf
        </Text>
       </View>
       <View style={styles.inputViewStyle}>
        <TextInput
         style={styles.inputStyle}
         multiline={true}
         placeholder="Write..."
         placeholderTextColor={Colors.pencilColor}
        />
       </View>
      </View>
      <View style={styles.bottomBtnView}>
       <TouchableOpacity style={styles.cancelBtn}>
        <Text allowFontScaling={false} style={styles.cancelText}>
         Cancel
        </Text>
       </TouchableOpacity>
       <TouchableOpacity style={styles.saveBtn}>
        <Text allowFontScaling={false} style={styles.saveText}>
         Submit
        </Text>
       </TouchableOpacity>
      </View>
      <View style={{ height: responsiveScreenHeight(3) }} />
     </View>
    </View>
   </Modal>
  </View>
 );
}
const styles = StyleSheet.create({
 title: {
  fontSize: 18,
  fontFamily: FontFamily.firaMedium,
  color: Colors.black
 },
 centeredView: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.darkOverlayColor
 },
 modalView: {
  width: responsiveScreenWidth(95),
  backgroundColor: 'white',
  borderRadius: 15,
  padding: 14,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: {
   width: 0,
   height: 2
  }
 },
 mainHeadingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 21
 },
 headingText: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaMedium,
  fontSize: 16
 },
 inputViewStyle: {
  width: responsiveScreenWidth(85),
  padding: 5,
  justifyContent: 'center',
  alignSelf: 'center',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: Colors.gray,
  borderRadius: 6,
  marginTop: '3%'
 },
 inputStyle: {
  height: moderateScale(60),
  justifyContent: 'center',
  alignItems: 'center',
  padding: 3,
  alignSelf: 'center',
  width: '100%',
  textAlignVertical: 'top'
 },
 lineStyle: {
  height: 1,
  width: responsiveScreenWidth(93),
  alignSelf: 'center',
  justifyContent: 'center',
  backgroundColor: Colors.gray,
  marginTop: '4%'
 },
 btnView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  width: '70%',
  alignSelf: 'flex-end',
  marginTop: '7%',
  left: responsiveScreenWidth(7)
 },
 bottomBtnView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: responsiveScreenWidth(60),
  alignSelf: 'flex-end',
  padding: 4,
  marginTop: responsiveScreenHeight(3)
 },
 cancelBtn: {
  padding: 11,
  width: moderateScale(100),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 9,
  backgroundColor: Colors.lightOrange
 },
 cancelText: {
  color: Colors.darkOrange,
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
 },
 saveBtn: {
  padding: 11,
  width: moderateScale(100),
  justifyContent: 'center',
  alignItems: 'center',
  //   borderWidth: 1,
  //   borderColor: Colors.lightDarkOrange,
  borderRadius: 9,
  backgroundColor: Colors.darkOrange
 },
 saveText: {
  color: Colors.white,
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
 },

 crossView: {
  alignSelf: 'flex-end',
  bottom: responsiveScreenHeight(8),
  left: 17,
  borderWidth: 2,
  borderColor: Colors.redCard,
  width: moderateScale(32),
  height: moderateScale(32),
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.white,
  borderRadius: 40
 }
});
