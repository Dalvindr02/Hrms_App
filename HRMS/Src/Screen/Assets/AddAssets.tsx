import moment from 'moment';
import React from 'react';
import { Text, View, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontFamily from '../../Constants/FontFamily';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';

import SelectDropdown from 'react-native-select-dropdown';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
export default function AddAssets(props: any) {
 return (
  <View>
   <Modal animationType="fade" transparent={true} visible={props?.modalVisible}>
    <View style={styles.centeredView}>
     <View style={styles.modalView}>
      <View style={styles.crossView}>
       <TouchableOpacity onPress={props?.onPress} activeOpacity={0.5}>
        <Entypo name="cross" size={30} color={Colors.redCard} />
       </TouchableOpacity>
      </View>
      <View style={{ alignSelf: 'flex-start', marginLeft: '7%' }}>
       <Text
        allowFontScaling={false}
        style={{
         color: Colors.black,
         fontFamily: FontFamily.firaRegular,
         fontSize: 18
        }}>
        Search
       </Text>
      </View>
      <View>
       <SelectDropdown
        data={props?.data}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
        }}
        //    defaultValue={'leaveData?.leaveType'}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text style={styles.dropdownButtonTxtStyle}>
            {selectedItem && selectedItem.title}
           </Text>
           <MaterialCommunityIcons
            name={isOpened ? 'chevron-up' : 'chevron-down'}
            style={styles.dropdownButtonArrowStyle}
           />
          </View>
         );
        }}
        renderItem={(item, index, isSelected) => {
         return (
          <View
           style={{
            ...styles.dropdownItemStyle,
            ...(isSelected && { backgroundColor: Colors.gray })
           }}>
           <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
          </View>
         );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={styles.dropdownMenuStyle}
       />
      </View>
      <View style={{ marginTop: '5%' }}>
       <SelectDropdown
        data={props?.data}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
        }}
        //    defaultValue={'leaveData?.leaveType'}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text style={styles.dropdownButtonTxtStyle}>
            {selectedItem && selectedItem.title}
           </Text>
           <MaterialCommunityIcons
            name={isOpened ? 'chevron-up' : 'chevron-down'}
            style={styles.dropdownButtonArrowStyle}
           />
          </View>
         );
        }}
        renderItem={(item, index, isSelected) => {
         return (
          <View
           style={{
            ...styles.dropdownItemStyle,
            ...(isSelected && { backgroundColor: Colors.gray })
           }}>
           <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
          </View>
         );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={styles.dropdownMenuStyle}
       />
      </View>
      <View style={{ height: responsiveScreenHeight(5) }} />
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
  width: responsiveScreenWidth(98),
  backgroundColor: 'white',
  borderRadius: 6,
  padding: 14,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: {
   width: 0,
   height: 2
  }
 },
 btnView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  width: '70%',
  alignSelf: 'flex-end',
  marginTop: '7%',
  left: responsiveScreenWidth(7)
 },
 cancelBtn: {
  width: moderateScale(80),
  justifyContent: 'center',
  alignItems: 'center',
  padding: 8,
  borderWidth: 1,
  borderRadius: 5,
  borderColor: Colors.redCard
 },
 cancelText: {
  color: Colors.redCard,
  fontFamily: FontFamily.firaMedium
 },
 saveBtn: {
  width: moderateScale(80),
  justifyContent: 'center',
  alignItems: 'center',
  padding: 8,
  borderWidth: 1,
  borderRadius: 5,
  borderColor: Colors.darkOrange
 },
 saveText: {
  color: Colors.darkOrange,
  fontFamily: FontFamily.firaMedium
 },

 dropdown: {
  width: responsiveScreenWidth(80),
  marginTop: '4%',
  borderColor: Colors.gray,
  height: moderateScale(35),
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 0.5,
  borderRadius: 8,
  paddingHorizontal: 8,
  flexDirection: 'row'
 },
 icon: {
  marginRight: 5
 },
 label: {
  position: 'absolute',
  backgroundColor: 'white',
  left: 22,
  top: 8,
  zIndex: 999,
  paddingHorizontal: 8,
  fontSize: 14
 },
 placeholderStyle: {
  fontSize: 16,
  color: Colors.black
 },
 selectedTextStyle: {
  fontSize: 13,
  fontFamily: FontFamily.firaRegular,
  color: Colors.black
 },
 iconStyle: {
  width: moderateScale(25),
  height: moderateScale(25),
  color: Colors.black,
  right: 7
 },
 inputSearchStyle: {
  height: 40,
  fontSize: 16,
  color: Colors.black
 },
 dropdownButtonStyle: {
  width: 200,
  height: 50,
  backgroundColor: '#E9ECEF',
  borderRadius: 12,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 12
 },
 dropdownButtonTxtStyle: {
  flex: 1,
  fontSize: 13,
  fontFamily: FontFamily.firaRegular,
  color: Colors.black
 },
 dropdownButtonArrowStyle: {
  fontSize: 28
 },
 dropdownButtonIconStyle: {
  fontSize: 28,
  marginRight: 8
 },
 dropdownMenuStyle: {
  backgroundColor: Colors.white,
  borderRadius: 8
 },
 dropdownItemStyle: {
  width: '100%',
  flexDirection: 'row',
  backgroundColor: Colors.white,
  paddingHorizontal: 12,
  justifyContent: 'center',
  alignItems: 'center',
  paddingVertical: 8
 },
 dropdownItemTxtStyle: {
  flex: 1,
  fontSize: 16,
  fontFamily: FontFamily.firaRegular,
  color: Colors.black
 },
 dropdownItemIconStyle: {
  fontSize: 28,
  marginRight: 8
 },
 crossView: {
  alignSelf: 'flex-end',
  bottom: responsiveScreenHeight(3.5),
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
