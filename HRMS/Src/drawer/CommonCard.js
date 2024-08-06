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
       fontFamily: FontFamily.medium,
       //  color: Colors.pencilColor,
       color: textColor,
       fontSize: 16
      }}>
      {title}
     </Text>
    </View>
    {/* {count && (
          <View
            style={{
              backgroundColor: newColor ? newColor : bgColor ? bgColor : '#fff',
              height: 35,
              borderRadius: 20,
              paddingTop: 10,
              paddingBottom: 10,
              paddingLeft: 20,
              paddingRight: 20,
              marginRight: 10,
            }}>
            <Text
              style={{
                color: isNew ? '#fff' : bgColor ? 'red' : '#000',
                fontWeight: '600',
                fontSize: 16,
              }}>
              {count}
            </Text>
          </View>
        )} */}
   </TouchableOpacity>
  </View>
 );
};

export default CommonCard;
