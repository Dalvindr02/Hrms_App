import React from 'react';
import {
 View,
 Text,
 StyleSheet,
 FlatList,
 TouchableOpacity,
 Image,
 SafeAreaView,
 ScrollView
} from 'react-native';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import FontFamily from '../../Constants/FontFamily';
import Colors from '../../Constants/Colors';
import { moderateScale } from 'react-native-size-matters';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Styles from './Styles';

const data = {
 shifts: [
  {
   name: 'Morning',
   time: '08:00 ~ 17:15',
   days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
   breaks: [
    { type: 'Coffee/Tea', time: '10:00 - 10:15', duration: '15 Min' },
    { type: 'Lunch/Dinner', time: '12:30 - 13:00', duration: '30 Min' },
    { type: 'Coffee/Tea', time: '15:00 - 15:15', duration: '15 Min' }
   ],
   shiftAllowance: 'No Shift Allowance Found',
   people: [
    { id: 1, name: 'RG', image: null },
    { id: 2, name: 'SU', image: null },
    { id: 3, name: 'JD', image: null },
    { id: 4, name: 'MN', image: null },
    { id: 5, name: 'AB', image: null }
   ]
  },
  {
   name: 'Night',
   time: '20:00 ~ 05:00',
   days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
   breaks: [
    { type: 'Dinner', time: '23:00 - 23:30', duration: '30 Min' },
    { type: 'Coffee/Tea', time: '02:00 - 02:15', duration: '15 Min' }
   ],
   shiftAllowance: 'Night Shift Allowance Applicable',
   people: [
    { id: 6, name: 'LP', image: null },
    { id: 7, name: 'PQ', image: null },
    { id: 8, name: 'XY', image: null }
   ]
  },
  {
   name: 'General',
   time: '09:00 ~ 18:00',
   days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
   breaks: [{ type: 'Lunch', time: '13:00 - 13:45', duration: '45 Min' }],
   shiftAllowance: 'Standard Allowance',
   people: [
    { id: 9, name: 'ZA', image: null },
    { id: 10, name: 'BC', image: null }
   ]
  }
 ]
};

export default function Shift() {
 return (
  <SafeAreaView style={Styles.container}>
   <TopHeader heading={'Shift'} />
   <View style={{ height: 10 }} />
   <FlatList
    data={data.shifts}
    showsVerticalScrollIndicator={false}
    keyExtractor={(item, index) => index.toString()}
    renderItem={({ item }) => (
     <View style={Styles.card}>
      {/* Shift Name and Time */}
      <Text allowFontScaling={false} style={Styles.shiftName}>
       {item.name} <Text style={Styles.shiftTime}>({item.time})</Text>
      </Text>

      {/* Days */}
      <View style={Styles.daysContainer}>
       {item.days.map((day, index) => (
        <Text
         allowFontScaling={false}
         key={index}
         style={[
          Styles.day,
          day === 'Sat' || day === 'Sun' ? Styles.weekendDay : Styles.weekday
         ]}>
         {day}
        </Text>
       ))}
      </View>

      {/* Breaks */}
      <Text allowFontScaling={false} style={Styles.sectionHeader}>
       Breaks
      </Text>
      <View style={Styles.breaksContainer}>
       {item.breaks.map((breakItem, index) => (
        <View key={index} style={Styles.breakRow}>
         <Text
          allowFontScaling={false}
          style={Styles.breakText}
          numberOfLines={1}
          ellipsizeMode="tail">
          {breakItem.type}
         </Text>
         <Text
          allowFontScaling={false}
          style={[Styles.breakText, Styles.breakTimeText]}
          numberOfLines={1}
          ellipsizeMode="tail">
          {breakItem.time}
         </Text>
         <Text
          allowFontScaling={false}
          style={[Styles.breakText, Styles.breakDurationText]}
          numberOfLines={1}
          ellipsizeMode="tail">
          {breakItem.duration}
         </Text>
        </View>
       ))}
      </View>

      {/* Shift Allowance */}
      <Text allowFontScaling={false} style={Styles.sectionHeader}>
       Shift Allowance
      </Text>
      <Text allowFontScaling={false} style={Styles.noAllowance}>
       {item.shiftAllowance}
      </Text>

      {/* People */}
      <Text allowFontScaling={false} style={Styles.sectionHeader}>
       People
      </Text>
      <View style={Styles.peopleContainer}>
       {item.people.map((person, index) => (
        <View key={person.id} style={Styles.person}>
         {person.image ? (
          <Image source={{ uri: person.image }} style={Styles.personImage} />
         ) : (
          <View style={Styles.placeholder}>
           <Text allowFontScaling={false} style={Styles.placeholderText}>
            {person.name}
           </Text>
          </View>
         )}
        </View>
       ))}
       {item.people.length > 5 && (
        <TouchableOpacity style={Styles.moreButton}>
         <Text allowFontScaling={false} style={Styles.moreText}>
          {item.people.length - 5}+ More
         </Text>
        </TouchableOpacity>
       )}
      </View>
     </View>
    )}
   />
  </SafeAreaView>
 );
}
