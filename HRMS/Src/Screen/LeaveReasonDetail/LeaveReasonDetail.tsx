import React, { useEffect, useState } from 'react';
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
import Entypo from 'react-native-vector-icons/Entypo';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import Styles from './Styles';
import { useNavigation } from '@react-navigation/native';
import { getLeaveList } from '../../Modules/getLeaveList';
import { useSelector, useDispatch } from 'react-redux';
import moment from 'moment';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import Loader from '../../Component/Loader';

export default function LeaveReasonDetail() {
 const navigation = useNavigation<any>();
 const dispatch = useDispatch();
 const { loading } = useSelector((state: any) => state.getLeaveList);
 const [leaveArr, setLeaveArr] = useState([]);

 const getUserLeaves = () => {
  dispatch<any>(getLeaveList()).then((response: any) => {
   console.warn('leave list 123', response?.payload.data?.leaves);
   setLeaveArr(response?.payload.data?.leaves);
  });
 };
 useEffect(() => {
  getUserLeaves();
 }, []);
 type ItemProps = { title: string };
 //@ts-ignore
 const leaveDetaiView = ({ item, index }) => {
  return (
   <View>
    <View style={Styles.listContainer}>
     <Image style={Styles.imageStyle} source={USER} />
     <View
      style={{
       width: moderateScale(187),
       left: responsiveScreenWidth(3)
      }}>
      <View>
       <Text
        allowFontScaling={false}
        style={[
         Styles.paidText,
         {
          fontSize: 15,
          color: Colors.black,
          fontFamily: FontFamily.firaMedium,
          marginTop: '1%'
         }
        ]}>
        Leave type
       </Text>
      </View>
      <Text
       allowFontScaling={false}
       style={[Styles.paidText, { marginTop: '1%' }]}>
       {moment(item?.date_from).format('ddd D MMMM YYYY')}
      </Text>
      <Text allowFontScaling={false} style={Styles.paidText}>
       {item?.reason}
      </Text>
      <Text allowFontScaling={false} style={Styles.paidText}>
       {item?.days} days
      </Text>
     </View>
     <Entypo
      name="chevron-thin-right"
      size={22}
      color={Colors.pencilColor}
      onPress={() => navigation.navigate('ViewLeave', { item: item })}
     />
    </View>
    <View style={Styles.itemFooter} />
   </View>
  );
 };

 return (
  <SafeAreaView style={Styles.container}>
   <View style={Styles.container}>
    <TopHeader
     heading={'Leave'}
     isButton={true}
     onPress={() => navigation.navigate('ApplyLeave')}
    />
    <View style={Styles.mainView}>
     {loading == true ? (
      <Loader loaderColor={{ backgrooundColor: Colors.darkOrange }} />
     ) : null}
     <View style={Styles.listView}>
      <FlatList
       data={leaveArr}
       renderItem={leaveDetaiView}
       keyExtractor={(item) => item.id.toString()}
       showsHorizontalScrollIndicator={false}
       showsVerticalScrollIndicator={false}
      />
     </View>
     <View style={{ height: moderateScale(2) }} />
    </View>
   </View>
  </SafeAreaView>
 );
}
