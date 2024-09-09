import React, { useState } from 'react';
import {
 Alert,
 Modal,
 StyleSheet,
 Text,
 Pressable,
 View,
 Image,
 TouchableOpacity
} from 'react-native';
import FontFamily from '../../../Constants/FontFamily';
import { moderateScale } from 'react-native-size-matters';
import { APP_LOGO } from '../../../Constants/Icons';
import Colors from '../../../Constants/Colors';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Entypo from 'react-native-vector-icons/Entypo';

const AddFile = (props: any) => {
 return (
  <View style={styles.centeredView}>
   <Modal animationType="slide" transparent={true} visible={props.visible}>
    <View style={styles.centeredView}>
     <View style={styles.modalView}>
      <Pressable
       onPress={props.closeModal}
       style={{
        width: moderateScale(35),
        height: moderateScale(35),
        borderRadius: 30,
        position: 'absolute',
        right: -5,
        top: -10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.white
       }}>
       <Entypo size={30} name="cross" color={Colors.red} />
      </Pressable>
      <Image
       style={{
        width: moderateScale(70),
        height: moderateScale(50)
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
       Choose Image Or Document
      </Text>

      <View
       style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: moderateScale(250)
       }}>
       <Pressable
        onPress={props.imagePress}
        style={{
         width: moderateScale(90),
         padding: 6,
         borderRadius: 12,
         justifyContent: 'center',
         alignItems: 'center',
         backgroundColor: Colors.darkOrange,
         marginTop: '11%'
        }}>
        <Text allowFontScaling={false} style={styles.textStyle}>
         Image
        </Text>
       </Pressable>
       <Pressable
        onPress={props?.openDocument}
        style={{
         width: moderateScale(90),
         padding: 6,
         borderRadius: 12,
         justifyContent: 'center',
         alignItems: 'center',
         backgroundColor: Colors.darkOrange,
         marginTop: '11%'
        }}>
        <Text allowFontScaling={false} style={styles.textStyle}>
         Document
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

export default AddFile;
