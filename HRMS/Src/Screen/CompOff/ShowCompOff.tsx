import moment from 'moment';
import React from 'react';
import {
 Text,
 View,
 Modal,
 TouchableOpacity,
 StyleSheet,
 ScrollView,
 Image
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontFamily from '../../Constants/FontFamily';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import TopHeader from '../../Component/TopHeader/TopHeader';

export default function ShowCompOff(props: any) {
 const itemData = props?.route?.params?.itemData;
 return (
  <View style={styles.centeredView}>
   <TopHeader heading="CompOff" />
   <ScrollView>
    <View style={styles.modalView}>
     <Image source={{ uri: itemData?.avatar }} style={styles.imageStyle} />

     <View style={styles.timeView}>
      <Text allowFontScaling={false} style={styles.startTime}>
       Created By
      </Text>
      <Text allowFontScaling={false} style={styles.endTime}>
       Employee
      </Text>
     </View>
     <View style={styles.timeInnerView}>
      <View style={styles.timerViewStyle}>
       <Text allowFontScaling={false} style={styles.startTime}>
        {itemData?.createdBy}
       </Text>
      </View>
      <View style={styles.timerViewStyle}>
       <Text allowFontScaling={false} style={styles.startTime}>
        {itemData?.user}
       </Text>
      </View>
     </View>
     <View style={styles.timeView}>
      <Text allowFontScaling={false} style={styles.startTime}>
       Ocassion
      </Text>
      <Text allowFontScaling={false} style={styles.endTime}>
       Created Date
      </Text>
     </View>
     <View style={styles.timeInnerView}>
      <View style={styles.timerViewStyle}>
       <Text allowFontScaling={false} style={styles.startTime}>
        {moment(itemData?.startTime).format('hh:mm:ss')}
       </Text>
      </View>
      <View style={styles.timerViewStyle}>
       <Text allowFontScaling={false} style={styles.startTime}>
        {moment(itemData?.endTime).format('hh:mm:ss')}
       </Text>
      </View>
     </View>
     <View style={[styles.timeView, { marginTop: '5%' }]}>
      <Text allowFontScaling={false} style={styles.startTime}>
       Select Compoff Date
      </Text>
      <Text allowFontScaling={false} style={[styles.endTime]}>
       Select Replace Date
      </Text>
     </View>
     <View style={styles.timeInnerView}>
      <View style={styles.timerViewStyle}>
       <Text allowFontScaling={false} style={styles.startTime}>
        {moment(itemData?.startDate).format('DD-MM-YYYY')}
       </Text>
      </View>
      <View style={styles.timerViewStyle}>
       <Text allowFontScaling={false} style={styles.startTime}>
        {moment(itemData?.endTime).format('DD-MM-YYYY')}
       </Text>
      </View>
     </View>
     <View style={[styles.timeView, { marginTop: '5%' }]}>
      <Text allowFontScaling={false} style={[styles.startTime]}>
       Status
      </Text>
      <Text
       allowFontScaling={false}
       style={[styles.endTime, { color: Colors.white }]}>
       {'..'}
      </Text>
     </View>
     <View style={styles.timeInnerView}>
      <View
       style={[
        styles.timerViewStyle,
        { backgroundColor: Colors.green, width: moderateScale(120) }
       ]}>
       <Text
        allowFontScaling={false}
        style={[
         styles.startTime,
         { color: Colors.white, fontFamily: FontFamily.medium }
        ]}>
        {'Approved'}
       </Text>
      </View>
      <View
       style={[styles.timerViewStyle, { borderColor: Colors.white }]}></View>
     </View>
     <View
      style={{ alignSelf: 'flex-start', marginTop: '5%', marginLeft: '1%' }}>
      <Text allowFontScaling={false} style={[styles.startTime]}>
       Description
      </Text>
     </View>
     <View style={styles.descriptionView}>
      <Text
       style={{
        color: Colors.black,
        fontFamily: FontFamily.firaRegular
       }}>
       {itemData?.description}
      </Text>
     </View>
    </View>
   </ScrollView>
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
  backgroundColor: Colors.white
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
 imageStyle: {
  width: moderateScale(100),
  height: moderateScale(100),
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  borderRadius: 50
 },
 descriptionView: {
  width: '100%',
  borderRadius: 5,
  padding: 8,
  marginTop: '2%',
  borderWidth: 1,
  height: moderateScale(60),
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
  height: moderateScale(35),
  width: moderateScale(140),
  borderWidth: 1,
  borderRadius: 5,
  justifyContent: 'center',
  alignItems: 'center',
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
  width: '97%',
  alignSelf: 'center',
  marginTop: '5%'
 },

 startTime: {
  color: Colors.black,
  fontFamily: FontFamily.latoRegular,
  fontSize: 14
 },
 label: {
  fontSize: 14,
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  marginVertical: 2
 }
});
