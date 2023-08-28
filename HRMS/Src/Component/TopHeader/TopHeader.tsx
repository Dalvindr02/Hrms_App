import React from 'react';
import { Image, Text, View } from 'react-native';
import { USER } from '../../Constants/Icons';
import Styles from './Styles';
export default function TopHeader() {
 return (
  <View style={Styles.mainView}>
   <View style={Styles.textWidth}>
    <Text style={Styles.mainHeading}>Hello User!</Text>
    <Text style={Styles.dateView}>Wed 12-Aug-2023</Text>
   </View>
   <Image style={Styles.headerIcon} source={USER} />
  </View>
 );
}
