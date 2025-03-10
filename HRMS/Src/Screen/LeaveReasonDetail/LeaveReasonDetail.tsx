import React, { useEffect, useState } from 'react';
import {
 BackHandler,
 DeviceEventEmitter,
 FlatList,
 Image,
 SafeAreaView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import { moderateScale } from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Colors from '../../Constants/Colors';
import Styles from './Styles';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getLeaveList } from '../../Modules/getLeaveList';
import { useSelector, useDispatch } from 'react-redux';
import moment from 'moment';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import Loader from '../../Component/Loader';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useAppSelector } from '../../store';
import { ADMIN, MANAGER } from '../../Constants/ApiUrl';
export default function LeaveReasonDetail() {
 const navigation = useNavigation<any>();
 const dispatch = useDispatch();
 const userData = useAppSelector((state) => state.dataStore.user);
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
  DeviceEventEmitter.addListener('cancelLeave', (event: any) => {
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
    <TouchableOpacity
     activeOpacity={0.6}
     onPress={() => navigation.navigate('ViewLeave', { item: item })}
     style={Styles.listContainer}>
     {item?.photo == '' || item?.photo == null ? (
      <FontAwesome5
       name="user-alt"
       color={Colors.black}
       size={40}
       style={{ bottom: 8 }}
      />
     ) : (
      <Image style={Styles.imageStyle} source={{ uri: item?.photo }} />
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
        {item?.leaveType}
       </Text>
      </View>
      <Text
       allowFontScaling={false}
       style={[Styles.paidText, { marginTop: '1%' }]}>
       Applied :-{moment(item?.created_at).format('YYYY-MM-DD')}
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
       <View
        style={[
         Styles.approveBtn,
         {
          width:
           item?.status == 2
            ? moderateScale(85)
            : item?.status == 3
            ? moderateScale(90)
            : moderateScale(75)
         }
        ]}>
        <View
         style={[
          Styles.dotView,
          {
           backgroundColor:
            item?.status == 0
             ? Colors.lightDarkOrange
             : item?.status == 1
             ? Colors.green
             : item?.status == 2
             ? Colors.pureRed
             : item?.status == 3
             ? Colors.darkOrange
             : item?.status == 4
             ? Colors.redCard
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
            item?.status == 0
             ? Colors.lightDarkOrange
             : item?.status == 1
             ? Colors.green
             : item?.status == 2
             ? Colors.pureRed
             : item?.status == 3
             ? Colors.darkOrange
             : item?.status == 4
             ? Colors.redCard
             : Colors.black
          }
         ]}>
         {item?.status == 0
          ? 'Pending'
          : item?.status == 1
          ? 'Approved'
          : item?.status == 2
          ? 'Disapproved'
          : item?.status == 3
          ? 'Conditionally Approved'
          : item?.status == 4
          ? 'Canceled'
          : null}
        </Text>
       </View>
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
             : Colors.black,
           right: item?.verified_status == 2 ? moderateScale(5) : 0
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
          ? 'Unverified'
          : item?.verified_status == 4
          ? 'Canceled'
          : null}
        </Text>
       </View>
      </View>
     </View>
     <Entypo
      name="chevron-thin-right"
      size={22}
      color={Colors.pencilColor}
      //onPress={() => navigation.navigate('ViewLeave', { item: item })}
     />
    </TouchableOpacity>
    <View style={Styles.itemFooter} />
   </View>
  );
 };

 return (
  <SafeAreaView style={Styles.container}>
   <View style={Styles.container}>
    <TopHeader
     heading={'Leave'}
     isButton={userData?.user_role === MANAGER || userData?.user_role === ADMIN}
     btnText={
      userData?.user_role === MANAGER || userData?.user_role === ADMIN
       ? 'Leave List'
       : null
     }
     onPress={() => {
      if (
       userData?.user_role === MANAGER
        ? navigation.navigate('VerifyLeaveList')
        : userData?.user_role === ADMIN
        ? navigation.navigate('TotalLeaveList')
        : null
      ) {
      }
     }}
    />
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
     <View
      style={{ position: 'absolute', bottom: moderateScale(12), right: 15 }}>
      <TouchableOpacity
       onPress={() => navigation.navigate('ApplyLeave')}
       style={Styles.verifyBtn}>
       <Text allowFontScaling={false} style={Styles.verifyBtnText}>
        Apply
       </Text>
       <Entypo name="plus" color={Colors.white} size={16} />
      </TouchableOpacity>
     </View>
    </View>
   </View>
  </SafeAreaView>
 );
}
