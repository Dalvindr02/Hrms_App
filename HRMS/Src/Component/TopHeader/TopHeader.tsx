import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { BELL, MENU, USER } from '../../Constants/Icons';
import Styles from './Styles';
import Colors from '../../Constants/Colors';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import { moderateScale } from 'react-native-size-matters';
export default function TopHeader(props: any) {
 const navigation = useNavigation<any>();
 return (
  <View style={Styles.mainView}>
   <View style={Styles.textWidth}>
    <TouchableOpacity
     disabled={false}
     onPress={() => navigation.toggleDrawer()}>
     <Image style={Styles.menuIcon} source={MENU} />
    </TouchableOpacity>
    {props.isBack == false ? null : (
     <TouchableOpacity
      style={{
       marginTop: '5%',
       marginLeft: '3%',
       position: 'absolute',
       bottom: -10,
       left: -12
      }}>
      <Feather
       name="chevron-left"
       size={25}
       color={Colors.black}
       style={{ left: 12 }}
       onPress={() => {
        navigation.goBack(), props?.backPress;
       }}
      />
     </TouchableOpacity>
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
   <FontAwesome5
    name="bell"
    size={24}
    style={{ bottom: moderateScale(15) }}
    color={Colors.black}
   />
   {props.isButton == true ? (
    <View style={Styles.btnView}>
     <TouchableOpacity onPress={props.onPress} style={Styles.btnStyle}>
      <Text allowFontScaling={false} style={Styles.btnText}>
       {props?.btnText}
      </Text>
     </TouchableOpacity>
    </View>
   ) : null}
  </View>
 );
}
