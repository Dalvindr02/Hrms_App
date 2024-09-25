import React, { useState } from 'react';
import {
 Alert,
 Modal,
 StyleSheet,
 Text,
 Pressable,
 View,
 Image,
 TextInput,
 TouchableOpacity
} from 'react-native';
import FontFamily from '../../../Constants/FontFamily';
import { moderateScale } from 'react-native-size-matters';
import { APP_LOGO, FILE_ICON } from '../../../Constants/Icons';
import Colors from '../../../Constants/Colors';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Loader from '../../../Component/Loader';

const PopUp = (props: any) => {
 return (
  <View style={styles.centeredView}>
   <Modal animationType="slide" transparent={true} visible={props.visible}>
    <View style={styles.centeredView}>
     <View style={styles.modalView}>
      <View style={styles.reasonView}>
       <TextInput
        placeholder="Reason"
        placeholderTextColor={Colors.black}
        multiline={true}
        onChangeText={props.onChangeText}
        style={[
         styles.reasonInput,
         { marginTop: props?.isFile == true ? '3%' : '16%' }
        ]}
       />
      </View>
      {props?.isFile == true ? (
       <TouchableOpacity onPress={props?.selectFile} style={[styles.totalBtn]}>
        <Image
         style={{ width: moderateScale(25), height: moderateScale(25) }}
         source={FILE_ICON}
        />
        <Text
         allowFontScaling={false}
         style={[styles.totalText, { fontSize: 14, right: moderateScale(12) }]}>
         Add Document
        </Text>
       </TouchableOpacity>
      ) : null}
      <View>{props?.loading == true ? <Loader /> : null}</View>

      <View
       style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '90%',
        alignItems: 'center'
       }}>
       <Pressable
        style={{
         width: moderateScale(90),
         padding: 6,
         borderRadius: 12,
         justifyContent: 'center',
         alignItems: 'center',
         backgroundColor: Colors.white,
         borderWidth: 1,
         borderColor: Colors.red,
         marginTop: '11%'
        }}
        onPress={props.cancelModal}>
        <Text
         allowFontScaling={false}
         style={[styles.textStyle, { color: Colors.black }]}>
         Cancel
        </Text>
       </Pressable>
       <Pressable
        disabled={props?.reason == '' ? true : false}
        style={{
         width: moderateScale(90),
         padding: 6,
         borderRadius: 12,
         justifyContent: 'center',
         alignItems: 'center',
         borderWidth: 1,
         borderColor: Colors.darkOrange,
         backgroundColor:
          props?.reason == '' ? Colors.white : Colors.darkOrange,
         marginTop: '11%'
        }}
        onPress={props.closeModal}>
        <Text
         allowFontScaling={false}
         style={[
          styles.textStyle,
          { color: props?.reason == '' ? Colors.black : Colors.white }
         ]}>
         Ok
        </Text>
       </Pressable>
      </View>
     </View>
    </View>
   </Modal>
  </View>
 );
};

const styles = StyleSheet.create({
 centeredView: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 22
 },
 modalView: {
  width: responsiveScreenWidth(72),
  height: responsiveScreenHeight(30),
  backgroundColor: 'white',
  borderRadius: 20,
  padding: 10,
  alignItems: 'center',
  //   justifyContent: 'center',
  shadowColor: '#000',
  shadowOffset: {
   width: 0,
   height: 2
  },
  shadowOpacity: 0.25,
  shadowRadius: 4,
  elevation: 5
 },
 totalBtn: {
  width: moderateScale(220),
  borderColor: Colors.gray,
  borderWidth: 1,
  justifyContent: 'space-around',
  flexDirection: 'row',
  alignItems: 'center',
  height: moderateScale(40),
  borderRadius: 7,
  marginTop: '5%'
 },
 totalText: {
  color: Colors.black,
  fontSize: 16,
  fontFamily: FontFamily.poppinRegular
 },
 button: {
  borderRadius: 20,
  padding: 10,
  elevation: 2
 },
 buttonOpen: {
  backgroundColor: '#F194FF'
 },
 buttonClose: {
  backgroundColor: '#2196F3'
 },
 textStyle: {
  color: 'white',
  textAlign: 'center',

  fontFamily: FontFamily.firaMedium
 },
 reasonView: {
  width: moderateScale(225),
  alignSelf: 'center',
  borderRadius: 7,
  borderWidth: 1,
  borderColor: Colors.gray,
  marginTop: '11%'
 },
 reasonInput: {
  width: moderateScale(220),
  height: moderateScale(60),
  fontFamily: FontFamily.poppinRegular,
  textAlignVertical: 'top',
  padding: 1,
  color: Colors.black,
  paddingLeft: 15,
  marginTop: '15%',
  backgroundColor: Colors.white,
  alignSelf: 'center'
 },
 modalText: {
  //   marginBottom: 15,
  marginTop: '6%',
  textAlign: 'center',
  fontFamily: FontFamily.firaRegular,
  fontSize: 16,
  color: Colors.black
 }
});

export default PopUp;
