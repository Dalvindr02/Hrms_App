import React from 'react';
import {
 Text,
 View,
 Modal,
 TouchableOpacity,
 StyleSheet,
 TextInput,
 SafeAreaView,
 ScrollView
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontFamily from '../../../Constants/FontFamily';
import Colors from '../../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import SelectDropdown from 'react-native-select-dropdown';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
export default function IntroductoryForm(props: any) {
 return (
  <View>
   <Modal animationType="fade" transparent={true} visible={props?.modalVisible}>
    <SafeAreaView
     style={{
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)' // Dim background
     }}>
     <View
      style={{
       flex: 1,
       borderRadius: 10,
       overflow: 'hidden' // Ensure the content doesn't overflow
      }}>
      <ScrollView>
       <View style={styles.centeredView}>
        <View style={styles.modalView}>
         <View style={{ alignSelf: 'center' }}>
          <Text
           allowFontScaling={false}
           style={{
            color: Colors.black,
            fontFamily: FontFamily.firaMedium,
            fontSize: 19
           }}>
           INTRODUCTORY CALL FORM
          </Text>
         </View>
         <View style={styles.lineStyle} />
         <View style={styles.crossView}>
          <TouchableOpacity onPress={props?.onPress} activeOpacity={0.5}>
           <Entypo name="cross" size={30} color={Colors.redCard} />
          </TouchableOpacity>
         </View>
         <View style={[styles.dropdownView]}>
          <View>
           <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
            <Text allowFontScaling={false} style={styles.dropdownHeading}>
             Phone No.
            </Text>
           </View>
           <TextInput
            placeholder=""
            placeholderTextColor={Colors.pencilColor}
            allowFontScaling={false}
            style={styles.textInputStyle}
           />
          </View>
          <View>
           <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
            <Text allowFontScaling={false} style={styles.dropdownHeading}>
             Start Date
            </Text>
           </View>
           <View>
            <TouchableOpacity
             onPress={props?.onPressStartDate}
             style={styles.dateBtnStyle}>
             <DateTimePickerModal
              isVisible={props?.isDatePickerVisible}
              mode="date"
              minimumDate={new Date()}
              onConfirm={props?.selectDatePicker}
              onCancel={props?.hideDatePicker}
             />
             <Text allowFontScaling={false} style={styles.dateTextStyle}>
              {props?.startDate == '' ? 'Start Date' : props?.startDate}
             </Text>
             <AntDesign name="calendar" color={Colors.pencilColor} size={18} />
            </TouchableOpacity>
           </View>
          </View>
         </View>
         <View>
          <View
           style={[
            styles.dropdownView,
            { marginTop: responsiveScreenHeight(3) }
           ]}>
           <View>
            <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
             <Text allowFontScaling={false} style={styles.dropdownHeading}>
              Start Time
             </Text>
            </View>
            <View>
             <TouchableOpacity
              onPress={props?.openStartPicker}
              style={styles.dateBtnStyle}>
              <DateTimePickerModal
               isVisible={props?.isStartDatePickerVisible}
               mode="time"
               minimumDate={new Date()}
               onConfirm={props?.selectStartTimePicker}
               onCancel={props?.hideStartTimePicker}
              />
              <Text allowFontScaling={false} style={styles.dateTextStyle}>
               {props?.startTime == '' ? 'Start Time' : props?.startTime}
              </Text>
              <AntDesign name="calendar" color={Colors.pencilColor} size={18} />
             </TouchableOpacity>
            </View>
           </View>
           <View>
            <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
             <Text allowFontScaling={false} style={styles.dropdownHeading}>
              End Time
             </Text>
            </View>
            <View>
             <TouchableOpacity
              onPress={props?.showEndTimePicker}
              style={styles.dateBtnStyle}>
              <DateTimePickerModal
               isVisible={props?.isEndDatePickerVisible}
               mode="time"
               minimumDate={new Date()}
               onConfirm={props?.selectEndTimePicker}
               onCancel={props?.hideEndTimePicker}
              />
              <Text allowFontScaling={false} style={styles.dateTextStyle}>
               {props?.endTime == '' ? 'End Time' : props?.endTime}
              </Text>
              <AntDesign name="calendar" color={Colors.pencilColor} size={18} />
             </TouchableOpacity>
            </View>
           </View>
          </View>
          <View
           style={{
            alignSelf: 'flex-start',
            marginLeft: '1%',
            marginTop: responsiveScreenHeight(3)
           }}>
           <Text allowFontScaling={false} style={styles.dropdownHeading}>
            Response
           </Text>
          </View>
          <View style={styles.inputViewStyle}>
           <TextInput
            allowFontScaling={false}
            style={styles.inputStyle}
            multiline={true}
            placeholderTextColor={Colors.pencilColor}
           />
          </View>
          <View
           style={{
            alignSelf: 'flex-start',
            marginLeft: '1%',
            marginTop: responsiveScreenHeight(3)
           }}>
           <Text allowFontScaling={false} style={styles.dropdownHeading}>
            Additional Comments
           </Text>
          </View>
          <View style={styles.inputViewStyle}>
           <TextInput
            allowFontScaling={false}
            style={styles.inputStyle}
            multiline={true}
            placeholderTextColor={Colors.pencilColor}
           />
          </View>
         </View>
         <View
          style={[
           styles.dropdownView,
           { marginTop: responsiveScreenHeight(3) }
          ]}>
          <View>
           <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
            <Text allowFontScaling={false} style={styles.dropdownHeading}>
             Current CTC (Yearly).
            </Text>
           </View>
           <TextInput
            placeholder=""
            placeholderTextColor={Colors.pencilColor}
            allowFontScaling={false}
            style={styles.textInputStyle}
           />
          </View>
          <View>
           <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
            <Text allowFontScaling={false} style={styles.dropdownHeading}>
             Expected CTC (Yearly).
            </Text>
           </View>
           <TextInput
            placeholder=""
            placeholderTextColor={Colors.pencilColor}
            allowFontScaling={false}
            style={styles.textInputStyle}
           />
          </View>
         </View>
         <View
          style={[
           styles.dropdownView,
           { marginTop: responsiveScreenHeight(3) }
          ]}>
          <View>
           <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
            <Text allowFontScaling={false} style={styles.dropdownHeading}>
             Experience
            </Text>
           </View>
           <View>
            <SelectDropdown
             data={props?.data}
             onSelect={(selectedItem: any, index: any) => {
              console.log(selectedItem, index);
             }}
             renderButton={(selectedItem: { title: any }, isOpened: any) => {
              return (
               <View style={[styles.dropdown]}>
                <Text
                 allowFontScaling={false}
                 style={styles.dropdownButtonTxtStyle}>
                 {(selectedItem && selectedItem.title) || 'Select '}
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
                <Text
                 allowFontScaling={false}
                 style={styles.dropdownItemTxtStyle}>
                 {item.title}
                </Text>
               </View>
              );
             }}
             showsVerticalScrollIndicator={false}
             dropdownStyle={styles.dropdownMenuStyle}
            />
           </View>
          </View>
          <View>
           <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
            <Text allowFontScaling={false} style={styles.dropdownHeading}>
             Experience
            </Text>
           </View>
           <View>
            <SelectDropdown
             data={props?.data}
             onSelect={(selectedItem: any, index: any) => {
              console.log(selectedItem, index);
             }}
             renderButton={(selectedItem: { title: any }, isOpened: any) => {
              return (
               <View style={[styles.dropdown]}>
                <Text
                 allowFontScaling={false}
                 style={styles.dropdownButtonTxtStyle}>
                 {(selectedItem && selectedItem.title) || 'Select '}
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
                <Text
                 allowFontScaling={false}
                 style={styles.dropdownItemTxtStyle}>
                 {item.title}
                </Text>
               </View>
              );
             }}
             showsVerticalScrollIndicator={false}
             dropdownStyle={styles.dropdownMenuStyle}
            />
           </View>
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
      </ScrollView>
     </View>
    </SafeAreaView>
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
  marginTop: responsiveScreenHeight(3)
  //   backgroundColor: Colors.darkOverlayColor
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
 inputViewStyle: {
  width: responsiveScreenWidth(90),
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
  height: moderateScale(30),
  justifyContent: 'center',
  alignItems: 'center',
  padding: 3,
  alignSelf: 'center',
  width: '100%'
  //   textAlignVertical: 'top'
 },
 dateBtnStyle: {
  width: moderateScale(150),
  height: moderateScale(30),
  padding: 5,
  paddingLeft: 12,
  paddingRight: 12,
  justifyContent: 'space-between',
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: Colors.gray,
  borderRadius: 5,
  marginTop: 5
 },
 dateTextStyle: {
  fontFamily: FontFamily.firaRegular,
  fontSize: 14,
  color: Colors.pencilColor
 },
 dropdownView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 2,
  width: responsiveScreenWidth(90),
  alignSelf: 'center'
  //   marginTop: responsiveScreenHeight(3)
 },
 dropdownHeading: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 13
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
  justifyContent: 'space-around',
  width: responsiveScreenWidth(70),
  alignSelf: 'flex-end',
  padding: 4,
  marginTop: responsiveScreenHeight(5)
 },
 textInputStyle: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  width: moderateScale(150),
  height: moderateScale(30),
  padding: 5,
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: Colors.gray,
  borderRadius: 5,
  marginTop: 5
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
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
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
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 },
 dropdown: {
  width: responsiveScreenWidth(40),
  marginTop: responsiveScreenHeight(0.9),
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
  fontSize: 28,
  color: Colors.pencilColor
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
