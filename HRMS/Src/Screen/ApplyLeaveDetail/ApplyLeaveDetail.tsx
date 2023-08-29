import React, { useState } from 'react';
import {
 Image,
 SafeAreaView,
 ScrollView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import { DATE_ICON } from '../../Constants/Icons';
import Feather from 'react-native-vector-icons/Feather';
import { TextInput } from 'react-native-gesture-handler';
import Toggle from 'react-native-toggle-element';
import Styles from './Styles';
export default function ApplyLeaveDetail() {
 const [isStatus, SetisStatus] = useState(0);
 const [toggleValue, setToggleValue] = useState(0);
 return (
  <SafeAreaView style={Styles.container}>
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.container}>
     <TopHeader />
     <View style={Styles.mainView}>
      <View style={Styles.btnView}>
       <TouchableOpacity
        onPress={() => SetisStatus(0)}
        style={[
         Styles.leaveBtn,
         { backgroundColor: isStatus == 0 ? Colors.black : 'transparent' }
        ]}>
        <Text
         style={[
          Styles.leaveBtnText,
          {
           color: isStatus == 0 ? Colors.white : Colors.black
          }
         ]}>
         UnPaid
        </Text>
       </TouchableOpacity>
       <TouchableOpacity
        onPress={() => SetisStatus(1)}
        style={[
         Styles.leaveBtn,
         { backgroundColor: isStatus == 1 ? Colors.black : 'transparent' }
        ]}>
        <Text
         style={[
          Styles.leaveBtnText,
          {
           color: isStatus == 1 ? Colors.white : Colors.black
          }
         ]}>
         Paid
        </Text>
       </TouchableOpacity>
      </View>
      <View style={Styles.dateMainView}>
       <TouchableOpacity style={Styles.startDateBtn}>
        <Text style={Styles.dateText}>Date</Text>
        <Image style={Styles.dateIcon} source={DATE_ICON} />
       </TouchableOpacity>
       <TouchableOpacity style={Styles.startDateBtn}>
        <Text style={Styles.dateText}>Date</Text>
        <Image style={Styles.dateIcon} source={DATE_ICON} />
       </TouchableOpacity>
      </View>
      <View style={Styles.typeDaysView}>
       <TouchableOpacity style={Styles.typeBtn}>
        <Text style={Styles.typeText}>Type</Text>
        <Feather name="chevron-down" size={29} color={Colors.black} />
       </TouchableOpacity>
       <TouchableOpacity style={Styles.totalBtn}>
        <Text style={Styles.totalText}>Total Days</Text>
       </TouchableOpacity>
      </View>
      <View style={Styles.reasonView}>
       <TextInput
        placeholder="Reason"
        placeholderTextColor={Colors.black}
        multiline={true}
        style={Styles.reasonInput}
       />
      </View>
      <Text style={Styles.adjustText}>Adjust Your EL</Text>
      <View style={Styles.toggleView}>
       <TouchableOpacity
        onPress={() => setToggleValue(0)}
        style={[
         Styles.toggleBtn,
         {
          backgroundColor: toggleValue == 0 ? Colors.black : 'transparent'
         }
        ]}>
        <Text
         style={[
          Styles.toggleText,
          {
           color: toggleValue == 0 ? Colors.white : Colors.black
          }
         ]}>
         No
        </Text>
       </TouchableOpacity>
       <TouchableOpacity
        onPress={() => setToggleValue(1)}
        style={[
         Styles.toggleBtn,
         {
          backgroundColor: toggleValue == 1 ? Colors.green : 'transparent'
         }
        ]}>
        <Text
         style={[
          Styles.toggleText,
          {
           color: toggleValue == 1 ? Colors.white : Colors.black
          }
         ]}>
         Yes
        </Text>
       </TouchableOpacity>
      </View>
      <TouchableOpacity
       onPress={() => setToggleValue(1)}
       style={Styles.applyBtn}>
       <Text style={Styles.applyText}>Apply</Text>
      </TouchableOpacity>
      <View style={{ height: moderateScale(30) }} />
     </View>
    </View>
    <View style={{ height: moderateScale(50) }} />
   </ScrollView>
  </SafeAreaView>
 );
}
