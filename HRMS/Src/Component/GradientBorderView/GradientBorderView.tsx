import React from 'react';
import { StyleSheet } from 'react-native';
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
