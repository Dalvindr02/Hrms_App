import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { BELL, MENU, USER } from '../../Constants/Icons';
import Styles from './Styles';
import Colors from '../../Constants/Colors';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
export default function TopHeader(props: any) {
 const navigation = useNavigation<any>();
 return (
  <View style={Styles.mainView}>
   <View style={Styles.textWidth}>
    <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
     <Image style={Styles.menuIcon} source={MENU} />
    </TouchableOpacity>
    {props.isBack == false ? null : (
     <View
      style={{
       marginTop: '5%',
       marginLeft: '3%',
       position: 'absolute',
       bottom: -10,
       left: -12
      }}>
      <Feather
       name="chevron-left"
       size={35}
       color={Colors.black}
       onPress={() => navigation.goBack()}
      />
     </View>
    )}
    <Text
     allowFontScaling={false}
     style={[
      Styles.dateView,
      { marginLeft: props.isBack == false ? '2%' : '18%' }
     ]}>
     {props.heading}
    </Text>
   </View>
   <Image style={Styles.bellStyle} source={BELL} />

   {props.isButton == true ? (
    <View style={Styles.btnView}>
     <TouchableOpacity onPress={props.onPress} style={Styles.btnStyle}>
      <Text allowFontScaling={false} style={Styles.btnText}>
       Apply
      </Text>
     </TouchableOpacity>
    </View>
   ) : null}
  </View>
 );
}
