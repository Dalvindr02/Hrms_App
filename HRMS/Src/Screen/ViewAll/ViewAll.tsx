import React from 'react';
import {
 BackHandler,
 FlatList,
 Image,
 SafeAreaView,
 Text,
 TouchableOpacity,
 View,
 Linking
} from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Colors from '../../Constants/Colors';
import Styles from './Styles';
import { APP_LOGO, CAKE, HOLIDAY, PARTY, WORK } from '../../Constants/Icons';
import moment from 'moment';
import FontFamily from '../../Constants/FontFamily';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { responsiveScreenHeight } from 'react-native-responsive-dimensions';

export default function ViewAll(props: any) {
 console.warn('params 123', props?.route?.params?.data);
 const Events = props?.route?.params?.data;
 const navigation = useNavigation();
 const data = Array.from({ length: 30 }, (_, index) => ({
  id: `${index + 1}`,
  label: `Item ${index + 1}`
 }));
 useFocusEffect(
  React.useCallback(() => {
   const onBackPress = () => {
    navigation.goBack();
    // Return true to stop default back navigation
    // Return false to keep default back navigation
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
 const eventList = ({ item, index }: any) => {
  console.warn('123 item', item);
  return (
   <View style={Styles.eventMainView}>
    {item?.photo?.match(/^https?:\/\/.+\/.+$/) ? (
     <TouchableOpacity
     //onPress={() => Linking.openURL(item?.photo)}
     >
      <Image style={Styles.eventImageStyle} source={{ uri: item?.photo }} />
     </TouchableOpacity>
    ) : (
     <View style={Styles.holidayView}>
      <Image style={Styles.holidayImage} source={APP_LOGO} />
     </View>
    )}
    <View style={Styles.eventTextView}>
     <Text allowFontScaling={false} style={Styles.eventMainHeading}>
      {item?.event_name}
     </Text>
     <Text
      allowFontScaling={false}
      style={[
       Styles.eventDateText,
       { marginTop: responsiveScreenHeight(0.3), fontSize: 11 }
      ]}>
      {item?.type}
     </Text>
     <Text
      allowFontScaling={false}
      style={[
       Styles.eventDateText,
       { marginTop: responsiveScreenHeight(0.3) }
      ]}>
      {moment(item?.date).format('DD-MM-YYYY')}
     </Text>
    </View>
    {item?.type == 'BirthDay' ? (
     <Image style={Styles.eventIcon} source={CAKE} />
    ) : item?.type == 'Event' ? (
     <Image style={Styles.eventIcon} source={PARTY} />
    ) : item?.type == 'Holiday' ? (
     <Image style={Styles.eventIcon} source={HOLIDAY} />
    ) : item?.type == 'Work Anniversary' ? (
     <Image style={Styles.workIcon} source={WORK} />
    ) : null}
   </View>
  );
 };
 return (
  <SafeAreaView
   style={{
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Colors.grayBackground
   }}>
   <TopHeader heading={'Events'} />

   <View
    style={{
     flex: 1,
     alignItems: 'center'
    }}>
    <View style={Styles.eventView}>
     {Events?.length > 0 ? (
      <FlatList
       data={Events}
       renderItem={eventList}
       initialNumToRender={21}
       key={'_'}
       keyExtractor={(item: any) => '_' + item.id}
       showsVerticalScrollIndicator={false}
      />
     ) : (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
       <Text
        allowFontScaling={false}
        style={{
         color: Colors.black,
         fontFamily: FontFamily.firaMedium,
         fontSize: 15
        }}>
        No Events Found
       </Text>
      </View>
     )}
    </View>
   </View>
  </SafeAreaView>
 );
}
