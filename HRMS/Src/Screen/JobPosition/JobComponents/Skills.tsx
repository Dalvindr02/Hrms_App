import React from 'react';
import {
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
import { SKILL_ICON } from '../../../Constants/Icons';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import FontFamily from '../../../Constants/FontFamily';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { FlatList } from 'react-native-gesture-handler';

export default function Skills(props: any) {
 const renderDepartment = ({ item }: any) => {
  return (
   <TouchableOpacity style={[styles.listItemView, { width: item?.title }]}>
    <Text allowFontScaling={false} style={styles.listItemTextStyle}>
     {item?.title}
    </Text>
   </TouchableOpacity>
  );
 };
 return (
  <ScrollView showsVerticalScrollIndicator={false}>
   <View>
    <View style={styles.mainView}>
     <View style={styles.borderViewStyle}>
      <Image style={styles.iconStyle} source={SKILL_ICON} />
     </View>
     <Text style={styles.headingText}>Skills</Text>
     <View style={styles.lineStyle} />
    </View>
    <View style={styles.skillBtnStyle}>
     <TouchableOpacity style={styles.mainBtnStyle}>
      <AntDesign name="plus" size={16} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.btnTextStyle}>
       Department
      </Text>
     </TouchableOpacity>
     <TouchableOpacity style={styles.mainBtnStyle}>
      <AntDesign name="plus" size={16} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.btnTextStyle}>
       Service
      </Text>
     </TouchableOpacity>
    </View>
    <View style={styles.skillBtnStyle}>
     <TouchableOpacity style={styles.mainBtnStyle}>
      <AntDesign name="plus" size={16} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.btnTextStyle}>
       Specific Service
      </Text>
     </TouchableOpacity>
     <TouchableOpacity style={styles.mainBtnStyle}>
      <AntDesign name="plus" size={16} color={Colors.black} />
      <Text allowFontScaling={false} style={styles.btnTextStyle}>
       Technology
      </Text>
     </TouchableOpacity>
    </View>
    <View style={styles.inputViewStyle}>
     <TextInput
      placeholder="Quick search"
      placeholderTextColor={Colors.pencilColor}
      multiline={true}
      allowFontScaling={false}
      style={styles.inputStyle}
     />
    </View>
    <View style={styles.listView}>
     <FlatList
      data={props?.departmentData}
      renderItem={renderDepartment}
      numColumns={4}
      style={{ marginLeft: responsiveScreenWidth(5) }}
      scrollToOverflowEnabled={false}
     />
    </View>
    <View style={styles.bottomBtnView}>
     <TouchableOpacity onPress={props?.onPressBack} style={styles.cancelBtn}>
      <Text allowFontScaling={false} style={styles.cancelText}>
       Back
      </Text>
     </TouchableOpacity>
     <TouchableOpacity onPress={props?.onPressNext} style={styles.saveBtn}>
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
 inputViewStyle: {
  width: moderateScale(320),
  padding: 5,
  justifyContent: 'center',
  alignItems: 'center',
  borderBottomWidth: 1,
  borderBottomColor: Colors.gray,
  borderRadius: 5,
  marginTop: responsiveScreenHeight(5),
  alignSelf: 'center'
 },
 inputStyle: {
  height: moderateScale(35),
  width: moderateScale(300),
  textAlignVertical: 'top',
  fontFamily: FontFamily.firaRegular,
  fontSize: 16,
  color: Colors.pencilColor,
  padding: 5
 },
 headingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 18,
  marginLeft: responsiveScreenWidth(1)
 },
 inputHeading: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  top: responsiveScreenHeight(3),
  marginLeft: responsiveScreenWidth(7)
 },
 listView: {
  height: responsiveScreenHeight(30),
  width: responsiveScreenWidth(90),
  alignSelf: 'center',
  marginTop: responsiveScreenHeight(3)
 },
 iconStyle: {
  width: moderateScale(18),
  height: moderateScale(18)
 },
 listItemTextStyle: {
  fontFamily: FontFamily.firaRegular,
  color: Colors.black,
  fontSize: 14
 },
 listItemView: {
  padding: 6,
  margin: 10,
  backgroundColor: Colors.grayBackground,
  borderRadius: 5
 },
 lineStyle: {
  height: 1,
  width: moderateScale(170),
  marginTop: responsiveScreenHeight(0.3),
  //   backgroundColor: Colors.gray
  borderColor: Colors.gray,
  borderWidth: 1.1,
  borderStyle: 'dashed'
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
 skillBtnStyle: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: responsiveScreenHeight(2),
  width: moderateScale(320),
  padding: 7,
  alignSelf: 'center'
 },
 mainBtnStyle: {
  width: moderateScale(140),
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  backgroundColor: Colors.grayCard,
  borderRadius: 9,
  padding: 8
 },
 btnTextStyle: {
  color: Colors.black,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 },
 bottomBtnView: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: responsiveScreenWidth(70),
  alignSelf: 'flex-end',
  padding: 4,
  marginTop: responsiveScreenHeight(2)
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
  borderRadius: 9,
  backgroundColor: Colors.darkOrange
 },
 saveText: {
  color: Colors.white,
  fontFamily: FontFamily.firaRegular,
  fontSize: 14
 }
});
