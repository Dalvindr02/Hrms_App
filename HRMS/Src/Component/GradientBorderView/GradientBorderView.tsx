// import React from 'react';
// import { View, StyleSheet } from 'react-native';
// import { LinearGradient } from 'react-native-linear-gradient';

// const GradientBorderView = ({
//  children,
//  colors,
//  style,
//  borderWidth,
//  borderRadius,
//  backgroundColor
// }: any) => {
//  return (
//   <LinearGradient
//    colors={colors}
//    style={[
//     styles.gradientBorder,
//     { padding: borderWidth, borderRadius },
//     style
//    ]}>
//    <View
//     style={[
//      styles.content,
//      {
//       borderRadius: borderRadius - borderWidth
//      }
//     ]}>
//     {children}
//    </View>
//   </LinearGradient>
//  );
// };

// const styles = StyleSheet.create({
//  gradientBorder: {
//   overflow: 'hidden'
//  },
//  content: {
//   backgroundColor: 'white' // Or your desired background color
//   //   flex: 1
//  }
// });

// export default GradientBorderView;

import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const GradientBorderView = ({
 children,
 colors,
 style,
 borderWidth,
 borderRadius,
 backgroundColor
}: any) => {
 return (
  <LinearGradient
   colors={colors}
   style={[
    styles.gradientBorder,
    { padding: borderWidth, borderRadius },
    style
   ]}>
   <LinearGradient
    start={{ x: 1, y: 1 }}
    end={{ x: 0, y: 1 }}
    colors={backgroundColor}
    // Gradient for the background
    style={[
     styles.content,
     {
      borderRadius: borderRadius - borderWidth
      // Ensure this works as intended
     }
    ]}>
    {children}
   </LinearGradient>
  </LinearGradient>
 );
};

const styles = StyleSheet.create({
 gradientBorder: {
  justifyContent: 'center',
  alignItems: 'center',
  overflow: 'hidden'
 },
 content: {
  flex: 1
 }
});

export default GradientBorderView;
