import React, { useEffect, useState } from 'react';
import {
 BackHandler,
 DeviceEventEmitter,
 FlatList,
 Image,
 SafeAreaView,
 Text,
 View
} from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import { moderateScale } from 'react-native-size-matters';
import { USER } from '../../Constants/Icons';
import Entypo from 'react-native-vector-icons/Entypo';
import Colors from '../../Constants/Colors';
import Styles from './Styles';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getVerifyLeaveList } from '../../Modules/getVerifyLeaveList';
import { useSelector, useDispatch } from 'react-redux';
import moment from 'moment';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import Loader from '../../Component/Loader';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

export default function VerifyLeaveList() {
 const navigation = useNavigation<any>();
 const dispatch = useDispatch();

 const { loading } = useSelector((state: any) => state.getVerifyLeaveList);
 const { submitLoading } = useSelector(
  (state: any) => state.getVerifyLeaveList
 );

 const [leaveArr, setLeaveArr] = useState([]);
 const statusColorMap = {
  0: Colors.lightDarkOrange,
  1: Colors.green,
  2: Colors.pureRed,
  3: Colors.darkOrange,
  4: Colors.redCard
 };

 const getUserLeaves = () => {
  dispatch<any>(getVerifyLeaveList()).then((response: any) => {
   console.warn('leave list 123', response?.payload.data);
   setLeaveArr(response?.payload.data?.data);
  });
 };
 useEffect(() => {
  getUserLeaves();
  reloadApi();
 }, []);
 useFocusEffect(
  React.useCallback(() => {
   const onBackPress = () => {
    navigation.goBack();
    // Return true to stop default back navigaton
    // Return false to keep default back navigaton
    return true;
   };

   // Add Event Listener for hardwareBackPress
   BackHandler.addEventListener('hardwareBackPress', onBackPress);

   return () => {
    // Once the Screen gets blur Remove Event Listener
    BackHandler.removeEventListener('hardwareBackPress', onBackPress);
   };
  }, [])
 );
 const reloadApi = () => {
  DeviceEventEmitter.addListener('verifyLeave', (event: any) => {
   if (event) {
    console.warn('emitter', event);
    getUserLeaves();
   } else {
    console.warn('123');
   }
  });
 };
 type ItemProps = { title: string };
 //@ts-ignore
 const leaveDetaiView = ({ item, index }) => {
  return (
   <View>
    <View style={Styles.listContainer}>
     {item?.emp_pic == '' || item?.emp_pic == null ? (
      <FontAwesome5
       name="user-alt"
       color={Colors.black}
       size={40}
       style={{ bottom: 8 }}
      />
     ) : (
      <Image style={Styles.imageStyle} source={{ uri: item?.emp_pic }} />
     )}
     <View
      style={{
       width: moderateScale(187),
       left: responsiveScreenWidth(3)
      }}>
      <View>
       <Text
        allowFontScaling={false}
        style={[Styles.paidText, Styles.paidText2]}>
        {item?.emp_name}
       </Text>
      </View>
      <View>
       <Text
        allowFontScaling={false}
        style={[Styles.paidText, Styles.paidText2]}>
        LeaveType:- {item?.leave_type}
       </Text>
      </View>

      <Text
       allowFontScaling={false}
       style={[Styles.paidText, { marginTop: '1%' }]}>
       Applied :- {moment(item?.created_at).format('YYYY-MM-DD')}
      </Text>
      <Text
       allowFontScaling={false}
       style={[Styles.paidText, { marginTop: '1%' }]}>
       {moment(item?.date_from).format('ddd D MMMM YYYY')}
      </Text>
      <Text allowFontScaling={false} style={Styles.paidText}>
       {Number(item?.days).toFixed(0)} {item?.days > 1 ? 'days' : 'day'}
      </Text>
      <View style={Styles.btnView}>
       <View style={Styles.approveBtn}>
        <View
         style={[
          Styles.dotView,
          {
           backgroundColor:
            item?.verified_status == 0
             ? Colors.lightDarkOrange
             : item?.verified_status == 1
             ? Colors.green
             : item?.verified_status == 2
             ? Colors.red
             : item?.verified_status == 4
             ? Colors.red
             : Colors.black
          }
         ]}
        />
        <Text
         allowFontScaling={false}
         style={[
          Styles.approveBtnText,
          {
           color:
            item?.verified_status == 0
             ? Colors.lightDarkOrange
             : item?.verified_status == 1
             ? Colors.green
             : item?.verified_status == 2
             ? Colors.red
             : item?.verified_status == 4
             ? Colors.red
             : Colors.black
          }
         ]}>
         {item?.verified_status == 0
          ? 'Pending'
          : item?.verified_status == 1
          ? 'Verified'
          : item?.verified_status == 2
          ? 'Unverifed'
          : item?.verified_status == 4
          ? 'Cancelled'
          : null}
        </Text>
       </View>
      </View>
     </View>
     <Entypo
      name="chevron-thin-right"
      size={22}
      color={Colors.pencilColor}
      onPress={() => navigation.navigate('ViewLeaveList', { item: item?.id })}
     />
    </View>
    <View style={Styles.itemFooter} />
   </View>
  );
 };

 return (
  <SafeAreaView style={Styles.container}>
   <View style={Styles.container}>
    <TopHeader heading={'Verify Leave'} isButton={false} />
    <View style={Styles.mainView}>
     {loading == true ? <Loader /> : null}
     <View style={Styles.listView}>
      {leaveArr?.length > 0 ? (
       <FlatList
        data={leaveArr}
        renderItem={leaveDetaiView}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
       />
      ) : (
       <View style={Styles.noDataView}>
        <Text allowFontScaling={false} style={Styles.noTextStyle}>
         No Data Found
        </Text>
       </View>
      )}
     </View>
     <View style={{ height: moderateScale(2) }} />
    </View>
   </View>
  </SafeAreaView>
 );
}
