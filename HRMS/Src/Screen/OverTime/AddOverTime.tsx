import moment from 'moment';
import React from 'react';
import { Text, View, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontFamily from '../../Constants/FontFamily';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { TextInput } from 'react-native-gesture-handler';
export default function AddOverTime(props: any) {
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
      <View style={styles.timeView}>
       <Text allowFontScaling={false} style={styles.startTime}>
        Created By
       </Text>
       <Text allowFontScaling={false} style={[styles.endTime]}>
        Start Date Time
       </Text>
      </View>
      <View style={styles.timeInnerView}>
       <View style={styles.timerViewStyle}>
        <Text allowFontScaling={false} style={styles.innerTimeText}>
         User name
        </Text>
       </View>
       <TouchableOpacity
        onPress={props?.openStartPicker}
        style={styles.timerViewStyle}>
        <DateTimePickerModal
         isVisible={props?.isStartDatePickerVisible}
         mode="datetime"
         minimumDate={new Date()}
         onConfirm={props?.selectStartTimePicker}
         onCancel={props?.hideStartTimePicker}
        />
        {props?.startTime == '' ? (
         <View style={styles.iconView}>
          <Text
           allowFontScaling={false}
           style={[styles.innerTimeText, { marginLeft: 0 }]}>
           {'DD-MM-YYYY'}
          </Text>
          <AntDesign name="calendar" size={18} color={Colors.pencilColor} />
         </View>
        ) : (
         <View>
          <Text
           allowFontScaling={false}
           style={[styles.innerTimeText, { marginLeft: '4%' }]}>
           {props?.startTime}
          </Text>
         </View>
        )}
       </TouchableOpacity>
      </View>
      <View style={[styles.timeView, { marginTop: '5%' }]}>
       <Text allowFontScaling={false} style={styles.startTime}>
        End Date Time
       </Text>
       <Text allowFontScaling={false} style={[styles.endTime]}>
        Duration
       </Text>
      </View>
      <View style={styles.timeInnerView}>
       <TouchableOpacity
        onPress={props?.showEndTimePicker}
        style={styles.timerViewStyle}>
        <DateTimePickerModal
         isVisible={props?.isEndDatePickerVisible}
         mode="datetime"
         minimumDate={new Date()}
         onConfirm={props?.selectEndTimePicker}
         onCancel={props?.hideEndTimePicker}
        />
        {props?.endTime == '' ? (
         <View style={styles.iconView}>
          <Text
           allowFontScaling={false}
           style={[styles.innerTimeText, { marginLeft: 0 }]}>
           {'DD-MM-YYYY'}
          </Text>
          <AntDesign name="calendar" size={18} color={Colors.pencilColor} />
         </View>
        ) : (
         <View>
          <Text
           allowFontScaling={false}
           style={[styles.innerTimeText, { marginLeft: '4%' }]}>
           {props?.endTime}
          </Text>
         </View>
        )}
       </TouchableOpacity>
       <View style={styles.timerViewStyle}>
        <Text allowFontScaling={false} style={styles.innerTimeText}>
         {props?.duration == '' ? 'Duration' : props?.duration}
        </Text>
       </View>
      </View>

      <View
       style={{ alignSelf: 'flex-start', marginTop: '5%', marginLeft: '1%' }}>
       <Text allowFontScaling={false} style={[styles.startTime]}>
        Description
       </Text>
      </View>
      <View style={styles.descriptionView}>
       <TextInput
        placeholder="Enter Description"
        placeholderTextColor={Colors.pencilColor}
        style={{ width: '90%', fontFamily: FontFamily.firaRegular }}
        multiline={true}
       />
      </View>
      <View style={styles.btnView}>
       <TouchableOpacity style={styles.cancelBtn}>
        <Text allowFontScaling={false} style={styles.cancelText}>
         Cancel
        </Text>
       </TouchableOpacity>
       <TouchableOpacity style={styles.saveBtn}>
        <Text allowFontScaling={false} style={styles.saveText}>
         Save
        </Text>
       </TouchableOpacity>
      </View>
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
 iconView: {
  width: moderateScale(150),
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  padding: 3,
  right: 5
 },
 descriptionView: {
  width: '100%',
  borderRadius: 5,
  padding: 8,
  marginTop: '2%',
  borderWidth: 1,
  height: moderateScale(80),
  borderColor: Colors.gray
 },

 timeInnerView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  alignSelf: 'center',
  alignItems: 'center',
  marginTop: '2%'
 },
 timerViewStyle: {
  padding: 5,
  height: moderateScale(40),
  width: moderateScale(155),
  borderWidth: 1,
  borderRadius: 5,
  justifyContent: 'center',
  borderColor: Colors.gray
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
 },
 endTime: {
  color: Colors.black,
  fontFamily: FontFamily.latoRegular,
  fontSize: 14
 },
 timeView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  alignSelf: 'center'
 },

 startTime: {
  color: Colors.black,
  fontFamily: FontFamily.latoRegular,
  fontSize: 14
 },
 innerTimeText: {
  color: Colors.black,
  fontFamily: FontFamily.latoRegular,
  fontSize: 12,
  marginLeft: '7%'
 },
 label: {
  fontSize: 14,
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  marginVertical: 2
 }
});
