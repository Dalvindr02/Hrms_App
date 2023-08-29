import React from 'react';
import {
 FlatList,
 Image,
 SafeAreaView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import { moderateScale } from 'react-native-size-matters';
import { USER } from '../../Constants/Icons';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import Styles from './Styles';
import { useNavigation } from '@react-navigation/native';

export default function LeaveReasonDetail() {
 const navigation = useNavigation<any>();

 const DATA = [
  {
   id: 1,
   title: 'Short Day leave'
  },
  {
   id: 2,
   title: 'Casual  leave',
   paid: 'paid'
  },
  {
   id: 3,
   title: 'Emergency leave',
   paid: 'paid'
  },
  {
   id: 2,
   title: 'Casual leave'
  }
 ];
 type ItemProps = { title: string };
 //@ts-ignore
 const leaveDetaiView = ({ item, index }) => {
  return (
   <View>
    <View style={Styles.listContainer}>
     <Image style={Styles.imageStyle} source={USER} />
     <View>
      <View style={Styles.textView}>
       <Text style={Styles.itemHeadingText}>{item.title}</Text>
       {item.paid == 'paid' ? (
        <View style={Styles.paidView}>
         <Text style={Styles.paidText}>{item.paid}</Text>
        </View>
       ) : null}
      </View>
      <Text style={Styles.paidText}>Wed 22aug 2023</Text>
      <Text style={Styles.paidText}>I have an urgent work</Text>
      <Text style={Styles.paidText}>1 Day</Text>
     </View>
     <Feather name="chevron-right" size={32} color={Colors.black} />
    </View>
    <View style={Styles.itemFooter} />
   </View>
  );
 };

 return (
  <SafeAreaView style={Styles.container}>
   <View style={Styles.container}>
    <TopHeader />
    <View style={Styles.mainView}>
     <View style={Styles.listView}>
      <FlatList
       data={DATA}
       renderItem={leaveDetaiView}
       keyExtractor={(item) => item.id.toString()}
       showsHorizontalScrollIndicator={false}
       showsVerticalScrollIndicator={false}
      />
     </View>
     <View style={{ height: moderateScale(70) }} />
     <TouchableOpacity
      onPress={() => navigation.navigate('ApplyLeave')}
      style={Styles.applyBtn}>
      <Text
       style={{
        color: Colors.white,
        fontFamily: FontFamily.poppinRegular,
        fontSize: 12
       }}>
       Apply
      </Text>
     </TouchableOpacity>
    </View>
   </View>
  </SafeAreaView>
 );
}
