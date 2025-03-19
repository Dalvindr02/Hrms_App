import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, View } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import Colors from '../../../../Constants/Colors';
import FontFamily from '../../../../Constants/FontFamily';
import { SKILL } from '../../../../Constants/Icons';

export default function SkillInfo(props: any) {
 const userData = [
  { id: 1, title: 'React-Native' },
  { id: 1, title: 'DevOps' },
  { id: 1, title: 'React' },
  { id: 1, title: 'Php' },
  { id: 1, title: 'Nodejs' },
  { id: 1, title: 'UI-Designing' }
 ];
 const renderList = ({ item }: any) => {
  return (
   <View style={{ padding: 6 }}>
    <TouchableOpacity style={[styles.btnStyle, { width: item?.title }]}>
     <Text allowFontScaling={false} style={[styles.btnTextStyle]}>
      {item?.title}
     </Text>
    </TouchableOpacity>
   </View>
  );
 };
 return (
  <View>
   {props?.btnIndex == 4 && (
    <View>
     <View style={[styles.headingView]}>
      <Image
       style={{ width: moderateScale(20), height: moderateScale(20) }}
       source={SKILL}
      />
      <Text allowFontScaling={false} style={styles.viewHeadingText}>
       Skills Info
      </Text>
     </View>
     <View style={styles.borderViewStyle}>
      <View style={styles.listViewStyle}>
       <FlatList
        data={userData}
        renderItem={renderList}
        numColumns={4}
        scrollToOverflowEnabled={false}
       />
      </View>
     </View>
    </View>
   )}
  </View>
 );
}

const styles = StyleSheet.create({
 headingView: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  padding: 4,
  width: moderateScale(105),
  marginLeft: responsiveScreenWidth(4),
  marginTop: responsiveScreenHeight(2)
 },
 borderViewStyle: {
  borderWidth: 1,
  borderRadius: 7,
  borderColor: Colors.lightDarkOrange,
  alignSelf: 'center',
  width: responsiveScreenWidth(90),
  marginTop: 8
 },
 viewHeadingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 16,
  marginLeft: responsiveScreenWidth(4)
 },

 listViewStyle: {
  width: responsiveScreenWidth(100),
  padding: 9,
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  marginTop: '1%'
 },
 btnStyle: {
  borderRadius: 8,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 6,
  borderWidth: 1,
  borderColor: Colors.grayBackground,
  margin: 3
 },
 btnTextStyle: {
  fontFamily: FontFamily.firaMedium,
  color: Colors.black,
  fontSize: 11
 }
});
