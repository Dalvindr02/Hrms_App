import React, { useEffect, useState } from 'react';
import {
 BackHandler,
 FlatList,
 Image,
 SafeAreaView,
 Text,
 TouchableOpacity,
 View
} from 'react-native';
import Styles from './Styles';
import Colors from '../../../Constants/Colors';
import TopHeader from '../../../Component/TopHeader/TopHeader';
import { moderateScale } from 'react-native-size-matters';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import {
 ASSETS,
 COMP_OFF,
 EXPENSE,
 LEAVES,
 OVERTIME,
 SHIFT
} from '../../../Constants/Icons';
import PopUp from './PopUp';
export default function Opertaions() {
 const navigation = useNavigation<any>();
 const dispatch = useDispatch();
 const [modalVisible, setModalVisible] = useState(false);
 const [data, setData] = useState<any>('');

 const cardData = [
  {
   id: 1,
   title: 'Leaves',
   description: 'Apply and view status of your leaves.',
   icon: LEAVES,
   screen: 'LeaveReasonDetail'
  },
  {
   id: 2,
   title: 'Overtime',
   description: 'Apply and view status of your OT.',
   icon: OVERTIME,
   screen: ''
  },
  {
   id: 3,
   title: 'Comp.off',
   description: 'Apply and view status of your comp off.',
   icon: COMP_OFF,
   screen: ''
  },
  {
   id: 4,
   title: 'Expense',
   description: 'Add and view status of your Expenses.',
   icon: EXPENSE,
   screen: ''
  },
  {
   id: 5,
   title: 'Assets',
   description: 'Request and view status of your Asset request.',
   icon: ASSETS,
   screen: ''
  },
  {
   id: 6,
   title: 'Shift',
   description: 'Update and view status of your Shift.',
   icon: SHIFT,
   screen: ''
  }
 ];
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
 //@ts-ignore
 const cardItems = ({ item, index }) => {
  const goToScreen = () => {
   setData(item);
   item?.screen == ''
    ? setModalVisible(true)
    : navigation.navigate(item?.screen);
  };
  return (
   <View style={Styles.cardContainer}>
    <View style={Styles.textView}>
     <Image style={Styles.cardImageStyle} source={{ uri: item?.icon }} />
     <Text allowFontScaling={false} style={Styles.cardHeadingText}>
      {item.title}
     </Text>

     <Text allowFontScaling={false} style={Styles.descriptionStyle}>
      {item.description}
     </Text>
     <TouchableOpacity
      //   disabled={item?.screen == '' ? true : false}
      onPress={() => goToScreen()}
      activeOpacity={0.5}
      style={Styles.exploreBtn}>
      <Text allowFontScaling={false} style={Styles.exploreText}>
       Explore
      </Text>
     </TouchableOpacity>
     <View style={{ alignSelf: 'center', marginTop: '10%' }} />
    </View>
   </View>
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <View style={Styles.container}>
    <TopHeader heading={'Operations'} />

    <View style={Styles.listContainer}>
     <FlatList
      data={cardData}
      renderItem={cardItems}
      key={'_'}
      keyExtractor={(item) => '_' + item.id}
      numColumns={2}
      showsVerticalScrollIndicator={false}
     />
     <View style={{ height: '24%' }} />
     <PopUp
      logo={{ uri: data?.icon }}
      mainHeading={data?.title}
      modalHeading={'This feature is not available yet'}
      visible={modalVisible}
      closeModal={() => setModalVisible(!modalVisible)}
     />
    </View>
   </View>
  </SafeAreaView>
 );
}
