import React, { useState } from 'react';
import {
 Text,
 View,
 Modal,
 TouchableOpacity,
 StyleSheet,
 FlatList
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontFamily from '../../../Constants/FontFamily';
import Colors from '../../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
export default function MoveToEmployee(props: any) {
 const data = [
  { id: 1, name: 'Podjinn', title: 'jinn' },
  { id: 2, name: 'Hrms', title: 'Leave Module' }
 ];
 const [idArr, setIdArr] = useState<any>([]);
 const renderItemList = ({ item, index }: any) => {
  const addItem = (id: any) => {
   const exist = idArr?.some((c: { id: any }) => c === id);
   if (exist) {
    const filteredArray = idArr.filter((c: { id: any }) => c !== id);
    setIdArr(filteredArray);
   } else {
    setIdArr([...idArr, id]);
   }
  };
  return (
   <View style={{ width: responsiveScreenWidth(100), alignSelf: 'center' }}>
    <View style={styles.itemMainView}>
     <View style={{ width: moderateScale(100) }}>
      <Text allowFontScaling={false} style={styles.projectHeading}>
       {item?.name}
      </Text>
     </View>
     <View style={styles.itemView}>
      <TouchableOpacity style={styles.circleBtn} />
      <View style={{ width: moderateScale(90) }}>
       <Text allowFontScaling={false} style={styles.itemTextStyle}>
        {item?.name}
       </Text>
      </View>
     </View>
     <View style={[styles.itemView]}>
      <TouchableOpacity
       style={[
        styles.circleBtn,
        {
         backgroundColor: idArr.includes(item.id)
          ? Colors.lightDarkOrange
          : Colors.white
        }
       ]}
       onPress={() => addItem(item?.id)}
      />
      <View style={{ width: moderateScale(90) }}>
       <Text allowFontScaling={false} style={styles.itemTextStyle}>
        {item?.title}
       </Text>
      </View>
     </View>
    </View>
   </View>
  );
 };
 return (
  <View>
   <Modal animationType="fade" transparent={true} visible={props?.modalVisible}>
    <View style={styles.centeredView}>
     <View style={styles.modalView}>
      <View style={{ alignSelf: 'center' }}>
       <Text allowFontScaling={false} style={styles.mainHeadingText}>
        Name
       </Text>
      </View>
      <View style={styles.lineStyle} />
      <View style={styles.crossView}>
       <TouchableOpacity onPress={props?.onPress} activeOpacity={0.5}>
        <Entypo name="cross" size={30} color={Colors.redCard} />
       </TouchableOpacity>
      </View>
      <View style={styles.headingView}>
       <Text allowFontScaling={false} style={styles.innerHeadingText}>
        Select The Platform And role
       </Text>
      </View>
      <FlatList data={data} renderItem={renderItemList} />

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
   </Modal>
  </View>
 );
}
const styles = StyleSheet.create({
 centeredView: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: Colors.darkOverlayColor
 },
 headingView: {
  alignSelf: 'flex-start',
  marginTop: responsiveScreenHeight(-2)
 },
 circleBtn: {
  padding: 3,
  width: moderateScale(16),
  height: moderateScale(16),
  borderRadius: 12,
  justifyContent: 'center',
  borderWidth: 1.8,
  borderColor: Colors.lightDarkOrange,
  alignItems: 'center',
  backgroundColor: Colors.white
 },
 itemView: {
  width: moderateScale(130),
  justifyContent: 'space-evenly',
  flexDirection: 'row',
  padding: 5,
  alignItems: 'center'
 },
 itemMainView: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  padding: 5,
  alignItems: 'center',
  width: responsiveScreenWidth(85),
  marginTop: responsiveScreenHeight(3),
  left: responsiveScreenWidth(2)
 },
 itemTextStyle: {
  color: Colors.pencilColor,
  fontFamily: FontFamily.firaRegular,
  fontSize: 13
 },
 innerHeadingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 14
 },
 projectHeading: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 17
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
 mainHeadingText: {
  color: Colors.black,
  fontFamily: FontFamily.firaMedium,
  fontSize: 21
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
  justifyContent: 'space-between',
  width: responsiveScreenWidth(60),
  alignSelf: 'flex-end',
  padding: 4,
  marginTop: responsiveScreenHeight(5)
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
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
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
  fontFamily: FontFamily.firaMedium,
  fontSize: 15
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
