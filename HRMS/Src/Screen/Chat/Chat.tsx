import React, { useState } from 'react';
import {
 Image,
 SafeAreaView,
 View,
 FlatList,
 TouchableOpacity,
 Linking,
 Platform,
 Text
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { setAdjustPan } from 'rn-android-keyboard-adjust';
import Styles from './Styles';
import { useNavigation } from '@react-navigation/native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Colors from '../../Constants/Colors';
import FontFamily from '../../Constants/FontFamily';
import { USER } from '../../Constants/Icons';
import moment from 'moment';
export default function Communication() {
 const navigation = useNavigation<any>();
 const [isIndex, SetisIndex] = useState(null);
 React.useEffect(() => {
  setAdjustPan();
 }, []);
 const DATA = [
  {
   id: 1,
   title: 'Harpreet '
  },
  {
   id: 2,
   title: 'Somvir'
  },
  {
   id: 3,
   title: 'Kunal'
  }
 ];

 type ItemProps = { item: { title: string; id: number }; index: number };
 const chatItem = ({ item, index }: ItemProps) => {
  //@ts-ignore
  const goToChat = (item, index) => {
   navigation.navigate('Chat', {
    item: item
   }),
    SetisIndex(index);
  };
  return (
   <TouchableOpacity
    activeOpacity={0.8}
    // onPress={() => goToChat(item, index)}
    style={[
     Styles.listView,
     {
      backgroundColor: isIndex == index ? Colors.gray : Colors.white
     }
    ]}>
    <View style={Styles.imageView}>
     <Image style={Styles.listIcon} source={USER} />
    </View>
    <View style={{ width: moderateScale(190) }}>
     <Text allowFontScaling={false} style={Styles.headingText}>
      {item.title}
     </Text>
     <Text allowFontScaling={false} style={Styles.msgText}>
      Messages
     </Text>
    </View>
    <View style={Styles.badgeView}>
     <Text allowFontScaling={false} style={Styles.badgeText}>
      {moment().format('HH:mm a')}
     </Text>
    </View>
   </TouchableOpacity>
  );
 };

 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Chat'} />
   <View style={{ marginTop: '6%' }}>
    <FlatList
     data={DATA}
     renderItem={chatItem}
     keyExtractor={(item) => item.id.toString()}
    />
   </View>
  </SafeAreaView>
 );
}
