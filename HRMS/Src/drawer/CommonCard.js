import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import { moderateScale } from 'react-native-size-matters';
import FontFamily from '../Constants/FontFamily';

const CommonCard = ({
 isNew,
 count,
 newColor,
 title,
 icon,
 bgColor,
 onClick,
 tintColor,
 height,
 width,
 textColor
}) => {
 return (
  <View style={{ width: '100%', height: 70, justifyContent: 'center' }}>
   <TouchableOpacity
    style={{
     width: '95%',
     height: moderateScale(45),
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'space-between',
     alignSelf: 'center',
     borderRadius: 5,
     backgroundColor: bgColor
    }}
    onPress={() => {
     onClick();
    }}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
     <Image
      source={icon}
      style={{
       height: height,
       width: width,
       marginLeft: responsiveScreenWidth(6),
       tintColor: tintColor
      }}
     />
     <Text
      allowFontScaling={false}
      style={{
       marginLeft: responsiveScreenWidth(11),
       fontFamily: FontFamily.firaSemiBold,
       color: textColor,
       fontSize: 17
      }}>
      {title}
     </Text>
    </View>
   </TouchableOpacity>
  </View>
 );
};

export default CommonCard;
