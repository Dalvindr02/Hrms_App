import React, { useState } from 'react';
import {
 FlatList,
 Image,
 SafeAreaView,
 ScrollView,
 TouchableOpacity
} from 'react-native';
import { Text, View } from 'react-native';
import TopHeader from '../../../Component/TopHeader/TopHeader';
import { USER } from '../../../Constants/Icons';
import { responsiveScreenHeight } from 'react-native-responsive-dimensions';
import Colors from '../../../Constants/Colors';
import Styles from './Styles';
import GradientBorderView from '../../../Component/GradientBorderView/GradientBorderView';
import BasicInfo from './ViewUserComponent/BasicInfo';
import WorkInfo from './ViewUserComponent/WorkInfo';
import PersonalInfo from './ViewUserComponent/PersonalInfo';
import ReachOutInfo from './ViewUserComponent/ReachOutInfo';
import DirectReporting from './ViewUserComponent/DirectReporting';
import FinancialInfo from './ViewUserComponent/Financialnfo';
import SkillInfo from './ViewUserComponent/SkillInfo';
import WorkStationInfo from './ViewUserComponent/WorkStationInfo';

export default function ViewUserDetail() {
 const [btnIndex, setBtnIndex] = useState(1);
 const userData = [
  { id: 1, btn: 'Basic info' },
  { id: 2, btn: 'Work info' },
  { id: 3, btn: 'Personal info' },
  { id: 4, btn: 'Skill info' },
  { id: 5, btn: 'Direct Reporting' },
  { id: 6, btn: 'Reach Out info' },
  { id: 7, btn: 'Financial info' },
  { id: 8, btn: 'WorkStation info' }
  // { id: 9, btn: 'Education info' },
  // { id: 10, btn: 'Seperation info' },
  //{ id: 11, btn: 'Experience info' },
  //{ id: 12, btn: 'Interview detail' }
 ];
 const renderBtnList = ({ item, index }: any) => {
  return (
   <View style={{ padding: 3 }}>
    <GradientBorderView
     colors={btnIndex == item?.id ? Colors.whiteGradient : Colors.graientColor}
     borderWidth={1.2}
     backgroundColor={
      btnIndex == item?.id ? Colors.btnGradient : Colors.whiteGradient
     }
     borderRadius={7}>
     <TouchableOpacity
      onPress={() => setBtnIndex(item?.id)}
      style={[Styles.btnStyle, { width: item?.btn }]}>
      <Text
       style={[
        Styles.btnTextStyle,
        { color: btnIndex == item?.id ? Colors.white : Colors.black }
       ]}>
       {item?.btn}
      </Text>
     </TouchableOpacity>
    </GradientBorderView>
   </View>
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'View Detail'} />
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.imageView}>
     <Image style={Styles.imageStyle} source={USER} />
    </View>
    <View style={Styles.imageTextView}>
     <Text allowFontScaling={false} style={Styles.nameText}>
      User Name
     </Text>
     <View style={Styles.listViewStyle}>
      <FlatList
       data={userData}
       renderItem={renderBtnList}
       numColumns={4}
       scrollToOverflowEnabled={false}
      />
     </View>
    </View>
    <BasicInfo btnIndex={btnIndex} />
    <WorkInfo btnIndex={btnIndex} />
    <PersonalInfo btnIndex={btnIndex} />
    <ReachOutInfo btnIndex={btnIndex} />
    <DirectReporting btnIndex={btnIndex} />
    <FinancialInfo btnIndex={btnIndex} />
    <SkillInfo btnIndex={btnIndex} />
    <WorkStationInfo btnIndex={btnIndex} />
    <View style={{ height: responsiveScreenHeight(8) }} />
   </ScrollView>
  </SafeAreaView>
 );
}
