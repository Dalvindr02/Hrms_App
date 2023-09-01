import React from 'react';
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
import { DATA } from '../../Utils/LeaveData';
import { moderateScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
export default function ApplyLeave() {
 const navigation = useNavigation<any>();

 //@ts-ignore

 const cardItems = ({ item, index }) => {
  return (
   <View style={Styles.cardContainer}>
    <View style={Styles.textView}>
     <Text allowFontScaling={false} style={Styles.cardHeadingText}>
      {item.title}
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
        6D
       </Text>
      </ProgressCircle>
     </View>
     {item.id !== 8 ? (
      <View style={Styles.cardInnerTextView}>
       <View style={[Styles.purpleView, { backgroundColor: item.color }]} />
       <Text
        allowFontScaling={false}
        style={[Styles.cardText, { width: item.id == 7 ? '65%' : '65%' }]}>
        {item.paidMonth}
       </Text>
       <Text style={Styles.cardText}>0.5 D</Text>
      </View>
     ) : null}
     {item.id !== 8 ? (
      <View style={Styles.cardInnerTextView}>
       <View style={[Styles.purpleView, { backgroundColor: item.color }]} />
       <Text
        allowFontScaling={false}
        style={[Styles.cardText, { width: '65%' }]}>
        {item.paidYear}
       </Text>
       <Text style={Styles.cardText}>0.5 D</Text>
      </View>
     ) : null}
     <View style={Styles.cardInnerTextView}>
      <View style={[Styles.purpleView, { backgroundColor: item.color }]} />
      <Text
       allowFontScaling={false}
       style={[Styles.cardText, { width: '65%' }]}>
       {item.consumed}
      </Text>
      <Text allowFontScaling={false} style={Styles.cardText}>
       0.5D
      </Text>
     </View>
     {item.id == 8 ? <View style={{ height: moderateScale(60) }} /> : null}
     {item.id !== 8 ? (
      <View style={Styles.cardInnerTextView}>
       <View style={[Styles.purpleView, { backgroundColor: Colors.gray }]} />
       <Text
        allowFontScaling={false}
        style={[Styles.cardText, { width: '73%' }]}>
        {item.unpaid}
       </Text>
       <Text allowFontScaling={false} style={Styles.cardText}>
        -D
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
    <TopHeader />
    <View style={Styles.listContainer}>
     <FlatList
      data={DATA}
      renderItem={cardItems}
      key={'_'}
      keyExtractor={(item) => '_' + item.id}
      numColumns={2}
      showsVerticalScrollIndicator={false}
     />
     <View style={{ height: '20%' }} />
    </View>
   </View>
  </SafeAreaView>
 );
}
