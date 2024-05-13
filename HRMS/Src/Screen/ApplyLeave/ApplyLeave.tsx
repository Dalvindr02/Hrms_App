import React, { useEffect, useState } from 'react';
import {
 FlatList,
 SafeAreaView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import Styles from './Styles';
import Colors from '../../Constants/Colors';
import ProgressCircle from 'react-native-progress-circle';
import TopHeader from '../../Component/TopHeader/TopHeader';
import { moderateScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import { getApplyLeaveList } from '../../Modules/getApplyLeaveList';
import { useSelector, useDispatch } from 'react-redux';
import Loader from '../../Component/Loader';
export default function ApplyLeave() {
 const navigation = useNavigation<any>();
 const [leaveArr, setLeaveArr] = useState([]);
 const dispatch = useDispatch();
 const { loading } = useSelector((state: any) => state.getApplyLeaveList);
 const getUserLeaves = () => {
  dispatch<any>(getApplyLeaveList()).then((response: any) => {
   console.warn('apply list data', response?.payload.data);

   const colors = [
    { color: Colors.darkYellow, bar: 89 },
    { color: Colors.greenCard, bar: 100 },
    { color: Colors.redCarmine, bar: 43 },
    { color: Colors.aquaCard, bar: 87 },
    { color: Colors.purpleCard, bar: 64 },
    { color: Colors.darkredCard, bar: 60 },
    { color: Colors.blueCard, bar: 75 },
    { color: Colors.pinkCard, bar: 50 }
   ];
   // Map over the response data and add color and bar properties
   const updatedLeaveArr = response?.payload.data.map(
    (item: any, index: number) => ({
     ...item,
     color: colors[index % colors.length].color, // Use modulo operator to cycle through colors array
     bar: colors[index % colors.length].bar // Use modulo operator to cycle through colors array
    })
   );

   setLeaveArr(updatedLeaveArr);
  });
 };

 useEffect(() => {
  getUserLeaves();
 }, []);
 //@ts-ignore
 const cardItems = ({ item, index }) => {
  return (
   <View style={Styles.cardContainer}>
    <View style={Styles.textView}>
     <Text allowFontScaling={false} style={Styles.cardHeadingText}>
      {item.leaveType}
     </Text>

     <View style={{ alignSelf: 'center', marginTop: '15%' }}>
      <ProgressCircle
       percent={item.bar}
       radius={50}
       borderWidth={7}
       color={item.color}
       shadowColor={Colors.grayCard}
       bgColor={Colors.white}>
       <Text allowFontScaling={false} style={Styles.availableText}>
        Available
       </Text>
       <Text allowFontScaling={false} style={Styles.dText}>
        {item?.available}D
       </Text>
      </ProgressCircle>
     </View>
     {item.id !== 8 ? (
      <View style={Styles.cardInnerTextView}>
       <View style={[Styles.purpleView, { backgroundColor: item.color }]} />
       <Text
        allowFontScaling={false}
        style={[Styles.cardText, { width: item.id == 7 ? '65%' : '65%' }]}>
        {'Paid Avail/Month'}
       </Text>
       <Text allowFontScaling={false} style={Styles.cardText}>
        {item?.paid_avail_per_month}D
       </Text>
      </View>
     ) : null}
     {item.id !== 8 ? (
      <View style={Styles.cardInnerTextView}>
       <View style={[Styles.purpleView, { backgroundColor: item.color }]} />
       <Text
        allowFontScaling={false}
        style={[Styles.cardText, { width: '65%' }]}>
        {'Paid Avail/Year'}
       </Text>
       <Text allowFontScaling={false} style={Styles.cardText}>
        {item?.paid_avail_per_year}D
       </Text>
      </View>
     ) : null}
     <View style={Styles.cardInnerTextView}>
      <View style={[Styles.purpleView, { backgroundColor: item.color }]} />
      <Text
       allowFontScaling={false}
       style={[Styles.cardText, { width: '65%' }]}>
       {'Consumed'}
      </Text>
      <Text allowFontScaling={false} style={Styles.cardText}>
       {item?.paid_consumed}D
      </Text>
     </View>
     {item.id == 8 ? <View style={{ height: moderateScale(60) }} /> : null}
     {item.id !== 8 ? (
      <View style={[Styles.cardInnerTextView, { left: 0 }]}>
       <View style={[Styles.purpleView, { backgroundColor: Colors.gray }]} />
       <Text
        allowFontScaling={false}
        style={[Styles.cardText, { width: '73%', left: 3 }]}>
        {' Unpaid Avail'}
       </Text>
       <Text allowFontScaling={false} style={Styles.cardText}>
        {item?.unpaid_avail}D
       </Text>
      </View>
     ) : null}
     {item.id !== 8 ? (
      <TouchableOpacity
       onPress={() =>
        navigation.navigate('ApplyLeaveDetail', {
         item: item
        })
       }
       style={[Styles.applyBtn, { backgroundColor: item?.color }]}>
       <Text allowFontScaling={false} style={Styles.btnText}>
        {item.id == 7 ? 'Encash' : 'Apply'}
       </Text>
      </TouchableOpacity>
     ) : (
      <View>
       <Text allowFontScaling={false} style={[Styles.btnText, Styles.offText]}>
        Want a Compensatory Off
       </Text>
       <TouchableOpacity
        style={[Styles.applyBtn, { backgroundColor: Colors.brown }]}>
        <Text allowFontScaling={false} style={Styles.btnText}>
         Move To Comp Off
        </Text>
       </TouchableOpacity>
      </View>
     )}
    </View>
   </View>
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <View style={Styles.container}>
    <TopHeader heading={'Leave'} />
    {loading == true ? <Loader /> : null}
    <View style={Styles.listContainer}>
     <FlatList
      data={leaveArr}
      renderItem={cardItems}
      key={'_'}
      keyExtractor={(item) => '_' + item.id}
      numColumns={2}
      showsVerticalScrollIndicator={false}
     />
     <View style={{ height: '24%' }} />
    </View>
   </View>
  </SafeAreaView>
 );
}
