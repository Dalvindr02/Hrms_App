import React, { useState } from 'react';
import {
 Alert,
 Modal,
 StyleSheet,
 Text,
 Pressable,
 View,
 Image
} from 'react-native';
import FontFamily from '../../../Constants/FontFamily';
import { moderateScale } from 'react-native-size-matters';
import { APP_LOGO } from '../../../Constants/Icons';
import Colors from '../../../Constants/Colors';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

const PopUp = (props: any) => {
 return (
  <View style={styles.centeredView}>
   <Modal animationType="slide" transparent={true} visible={props.visible}>
    <View style={styles.centeredView}>
     <View style={styles.modalView}>
      <Image
       style={{
        width: moderateScale(70),
        height: moderateScale(70),
        marginTop: '6%'
       }}
       source={props.logo}
      />
      <Text
       allowFontScaling={false}
       style={{
        fontWeight: '700',
        marginTop: '6%',
        fontSize: 16,
        color: Colors.black
       }}>
       {props.mainHeading}
      </Text>

      <Text style={styles.modalText}>{props.modalHeading}</Text>
      <Pressable
       style={{
        width: moderateScale(100),
        padding: 6,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.darkOrange,
        marginTop: '11%'
       }}
       onPress={props.closeModal}>
       <Text allowFontScaling={false} style={styles.textStyle}>
        Ok
       </Text>
      </Pressable>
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
