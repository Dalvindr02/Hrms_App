import React from 'react';
import { View, Text } from 'react-native';
import {
 BallIndicator,
 BarIndicator,
 DotIndicator,
 MaterialIndicator,
 PacmanIndicator,
 PulseIndicator,
 SkypeIndicator,
 UIActivityIndicator,
 WaveIndicator
} from 'react-native-indicators';
import Colors from '../Constants/Colors';
import Fonts from '../Constants/FontFamily';

const Loader = (props: any) => (
 <View
  style={[
   {
    flex: 1,
    position: 'absolute',
    top: -24,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    zIndex: 500
   },
   props.loaderStyle
  ]}>
  <View
   style={[
    {
     flex: 1,
     position: 'absolute',
     top: 0,
     left: 0,
     right: 0,
     bottom: 0,
     flexDirection: 'row',
     justifyContent: 'center',
     alignItems: 'center',
     opacity: 0.7
    },
    props.loaderColor
   ]}></View>
  <SkypeIndicator color={Colors.darkOrange} size={props.size} />
  <View
   style={{
    position: 'absolute',
    top: '12%',
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent'
   }}>
   <Text
    allowFontScaling={false}
    style={{
     color: Colors.white,
     fontFamily: Fonts.firaRegular,
     fontSize: 20
    }}>
    {props.loaderText}
   </Text>
  </View>
 </View>
);

export default Loader;
