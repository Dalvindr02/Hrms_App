import React from 'react';
import {
 SafeAreaView,
 Text,
 View,
 Image,
 StyleSheet,
 TouchableOpacity,
 TextInput,
 ScrollView
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Colors from '../../../Constants/Colors';
import { JOBTITLE } from '../../../Constants/Icons';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import FontFamily from '../../../Constants/FontFamily';
import SelectDropdown from 'react-native-select-dropdown';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

export default function JobTitle(props: any) {
 return (
  <ScrollView showsVerticalScrollIndicator={false}>
   <View>
    <View style={styles.mainView}>
     <View style={styles.borderViewStyle}>
      <Image style={styles.iconStyle} source={JOBTITLE} />
     </View>
     <Text style={styles.headingText}>Job Title</Text>
     <View style={styles.lineStyle} />
    </View>
    <View style={[styles.dropdownView]}>
     <View>
      <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
       <Text allowFontScaling={false} style={styles.dropdownHeading}>
        Job Type
       </Text>
      </View>
      <View>
       <SelectDropdown
        data={props?.jobType}
        dropdownOverlayColor={'rgba(0,0,0,0.1)'}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         props?.sendJobType(selectedItem);
        }}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text allowFontScaling={false} style={styles.dropdownButtonTxtStyle}>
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
            ...(isSelected && { backgroundColor: Colors.grayBackground })
           }}>
           <Text allowFontScaling={false} style={styles.dropdownItemTxtStyle}>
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
        Work Type
       </Text>
      </View>
      <View>
       <SelectDropdown
        data={props?.workType}
        dropdownOverlayColor={'rgba(0,0,0,0.1)'}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         props?.sendWorkLType(selectedItem);
        }}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text allowFontScaling={false} style={styles.dropdownButtonTxtStyle}>
            {(selectedItem && selectedItem.title) || 'Select '}
           </Text>
           <MaterialCommunityIcons
            name={isOpened ? 'chevron-up' : 'chevron-down'}
            style={styles.dropdownButtonArrowStyle}
           />
          </View>
         );
         ``;
        }}
        renderItem={(item, index, isSelected) => {
         return (
          <View
           style={{
            ...styles.dropdownItemStyle,
            ...(isSelected && { backgroundColor: Colors.grayBackground })
           }}>
           <Text allowFontScaling={false} style={styles.dropdownItemTxtStyle}>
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
    <View style={[styles.dropdownView]}>
     <View>
      <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
       <Text allowFontScaling={false} style={styles.dropdownHeading}>
        Shift Type
       </Text>
      </View>
      <View>
       <SelectDropdown
        data={props?.shiftType}
        dropdownOverlayColor={'rgba(0,0,0,0.1)'}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
        }}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text allowFontScaling={false} style={styles.dropdownButtonTxtStyle}>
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
            ...(isSelected && { backgroundColor: Colors.grayBackground })
           }}>
           <Text allowFontScaling={false} style={styles.dropdownItemTxtStyle}>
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
        Locations
       </Text>
      </View>
      <SelectDropdown
       data={props?.workLocationData}
       dropdownOverlayColor={'rgba(0,0,0,0.1)'}
       //    search
       //    searchPlaceHolder="search locations"
       disableAutoScroll={true}
       onSelect={(selectedItem: any, index: any) => {
        console.log(selectedItem, index);
        props?.sendWorkLocation(selectedItem);
       }}
       renderButton={(selectedItem: { title: any }, isOpened: any) => {
        return (
         <View style={[styles.dropdown]}>
          <Text allowFontScaling={false} style={styles.dropdownButtonTxtStyle}>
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
           ...(isSelected && { backgroundColor: Colors.grayBackground })
          }}>
          <Text allowFontScaling={false} style={styles.dropdownItemTxtStyle}>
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
    <View style={[styles.dropdownView]}>
     <View>
      <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
       <Text allowFontScaling={false} style={styles.dropdownHeading}>
        Country
       </Text>
      </View>
      <View>
       <SelectDropdown
        data={props?.countryData}
        dropdownOverlayColor={'rgba(0,0,0,0.1)'}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         props?.sendCountryData(selectedItem);
        }}
        search
        searchPlaceHolder="search country"
        disableAutoScroll={true}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text allowFontScaling={false} style={styles.dropdownButtonTxtStyle}>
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
            ...(isSelected && { backgroundColor: Colors.grayBackground })
           }}>
           <Text allowFontScaling={false} style={styles.dropdownItemTxtStyle}>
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
        State
       </Text>
      </View>
      <View>
       <SelectDropdown
        data={props?.stateData}
        dropdownOverlayColor={'rgba(0,0,0,0.1)'}
        search
        searchPlaceHolder="search state"
        disableAutoScroll={true}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         props?.sendStateData(selectedItem);
        }}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text allowFontScaling={false} style={styles.dropdownButtonTxtStyle}>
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
            ...(isSelected && { backgroundColor: Colors.grayBackground })
           }}>
           <Text allowFontScaling={false} style={styles.dropdownItemTxtStyle}>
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
    <View style={[styles.dropdownView]}>
     <View>
      <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
       <Text allowFontScaling={false} style={styles.dropdownHeading}>
        City
       </Text>
      </View>
      <View>
       <SelectDropdown
        data={props?.cityData}
        dropdownOverlayColor={'rgba(0,0,0,0.1)'}
        search
        searchPlaceHolder="search city"
        disableAutoScroll={true}
        onSelect={(selectedItem: any, index: any) => {
         console.log(selectedItem, index);
         props?.sendCityData(selectedItem);
        }}
        renderButton={(selectedItem: { title: any }, isOpened: any) => {
         return (
          <View style={[styles.dropdown]}>
           <Text allowFontScaling={false} style={styles.dropdownButtonTxtStyle}>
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
            ...(isSelected && { backgroundColor: Colors.grayBackground })
           }}>
           <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
          </View>
         );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={styles.dropdownMenuStyle}
       />
      </View>
     </View>
     <View style={{ marginTop: responsiveScreenHeight(2.5) }}>
      <TouchableOpacity onPress={props?.onSelectHr} style={styles.cancelBtn}>
       <Text allowFontScaling={false} style={styles.cancelText}>
        Select Hr
       </Text>
      </TouchableOpacity>
     </View>
    </View>
    <View style={[styles.dropdownView]}>
     <View>
      <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
       <Text allowFontScaling={false} style={styles.dropdownHeading}>
        Experience
       </Text>
      </View>
      <View style={styles.circleBtnView}>
       <TouchableOpacity
        onPress={props?.increaseExperience}
        style={styles.innerCircleBtnView}>
        <AntDesign name="plus" size={15} color={Colors.black} />
       </TouchableOpacity>
       <Text allowFontScaling={false} style={styles.circleTextStyle}>
        {props?.experienceText}
       </Text>
       <TouchableOpacity
        onPress={props?.decreaseExperience}
        style={styles.innerCircleBtnView}>
        <AntDesign name="minus" size={15} color={Colors.black} />
       </TouchableOpacity>
      </View>
     </View>
     <View>
      <View style={{ alignSelf: 'flex-start', marginLeft: '2%' }}>
       <Text allowFontScaling={false} style={styles.dropdownHeading}>
        Avail Post
       </Text>
      </View>
      <View style={styles.circleBtnView}>
       <TouchableOpacity
        onPress={props?.increasePost}
        style={styles.innerCircleBtnView}>
        <AntDesign name="plus" size={15} color={Colors.black} />
       </TouchableOpacity>
       <Text allowFontScaling={false} style={styles.circleTextStyle}>
        {props?.postText}
       </Text>
       <TouchableOpacity
        onPress={props?.decreasePost}
        style={styles.innerCircleBtnView}>
        <AntDesign name="minus" size={15} color={Colors.black} />
       </TouchableOpacity>
      </View>
     </View>
    </View>
    <View style={styles.inputViewStyle}>
     <TextInput
      placeholder="Offered Package"
      placeholderTextColor={Colors.pencilColor}
      multiline={true}
      keyboardType="number-pad"
      allowFontScaling={false}
      style={styles.inputStyle}
      onChangeText={props?.onChangeOfferText}
     />
    </View>
    <View style={styles.bottomBtnView}>
     {/* <TouchableOpacity onPress={props?.onPressBack} style={styles.cancelBtn}>
      <Text allowFontScaling={false} style={styles.cancelText}>
       Back
      </Text>
     </TouchableOpacity> */}
     <TouchableOpacity onPress={props?.onPressNext} style={[styles.saveBtn]}>
      <Text allowFontScaling={false} style={styles.saveText}>
       Next
      </Text>
     </TouchableOpacity>
    </View>
    <View style={{ height: responsiveScreenHeight(8) }} />
   </View>
  </ScrollView>
 );
}
const styles = StyleSheet.create({
 borderViewStyle: {
  width: moderateScale(36),
  height: moderateScale(36),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 50,
  borderColor: Colors.gray,
  borderWidth: 1.3,
  borderStyle: 'dashed'
 },
 mainView: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-around',
  padding: 3,
  width: responsiveScreenWidth(90),
  marginTop: responsiveScreenHeight(2),
  marginLeft: responsiveScreenWidth(2)
 },
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 18,
  marginLeft: responsiveScreenWidth(1)
 },
 iconStyle: {
  width: moderateScale(18),
  height: moderateScale(20)
 },
 lineStyle: {
  height: 1,
  width: moderateScale(170),
  marginTop: responsiveScreenHeight(0.3),
  //   backgroundColor: Colors.gray,
  borderColor: Colors.gray,
  borderWidth: 1.1,
  borderStyle: 'dashed'
 },
 dropdown: {
  width: responsiveScreenWidth(40),
  marginTop: responsiveScreenHeight(0.9),
  borderColor: Colors.gray,
  backgroundColor: Colors.grayCard,
  height: moderateScale(35),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 8,
  paddingHorizontal: 8,
  flexDirection: 'row'
 },
 dropdownView: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 2,
  width: responsiveScreenWidth(90),
  alignSelf: 'center',
  marginTop: responsiveScreenHeight(3)
 },
 dropdownHeading: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 12
 },
 dropdownButtonStyle: {
  width: 200,
  height: 50,
  backgroundColor: Colors.white,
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
  fontSize: 24,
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
 circleBtnView: {
  width: moderateScale(148),
  height: moderateScale(45),
  flexDirection: 'row',
  justifyContent: 'space-between',
  backgroundColor: Colors.grayCard,
  borderRadius: 9,
  padding: 8,
  alignItems: 'center',
  marginTop: responsiveScreenHeight(1)
 },
 innerCircleBtnView: {
  width: moderateScale(22),
  height: moderateScale(22),
  borderRadius: 50,
  backgroundColor: Colors.gray,
  justifyContent: 'center',
  alignItems: 'center'
 },
 circleTextStyle: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 16
 },
 inputViewStyle: {
  width: moderateScale(320),
  padding: 5,
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: Colors.gray,
  borderRadius: 5,
  marginTop: responsiveScreenHeight(4),
  alignSelf: 'center'
 },
 inputStyle: {
  height: moderateScale(50),
  width: moderateScale(300),
  textAlignVertical: 'top',
  fontFamily: FontFamily.firaRegular,
  fontSize: 16,
  color: Colors.pencilColor,
  padding: 5
 },
 bottomBtnView: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: responsiveScreenWidth(40),
  alignSelf: 'flex-end',
  padding: 4,
  marginTop: responsiveScreenHeight(4)
 },
 cancelBtn: {
  padding: 10,
  width: moderateScale(150),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 9,
  backgroundColor: Colors.grayCard
 },
 cancelText: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 },
 saveBtn: {
  padding: 11,
  width: moderateScale(100),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 9,
  backgroundColor: Colors.darkOrange
 },
 saveText: {
  color: Colors.white,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 }
});
