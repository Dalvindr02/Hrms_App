import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';
import Colors from '../Constants/Colors';

export function HelloWidget() {
 return (
  <FlexWidget
   style={{
    height: 'match_parent',
    width: 'match_parent',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16
   }}>
   <TextWidget
    text="Hello"
    style={{
     fontSize: 32,
     fontFamily: 'Inter',
     //@ts-ignore
     color: Colors.red
    }}
   />
  </FlexWidget>
 );
}
