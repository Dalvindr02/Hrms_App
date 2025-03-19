import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import {
 Provider as PaperProvider,
 Menu,
 IconButton,
 Divider
} from 'react-native-paper';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import { moderateScale } from 'react-native-size-matters';
import FontFamily from '../../Constants/FontFamily';
import Colors from '../../Constants/Colors';

export default function ActionMenu(props: any) {
 const [visible, setVisible] = React.useState(false);

 const openMenu = () => setVisible(true);
 const closeMenu = () => setVisible(false);

 const handleAction = () => {
  closeMenu();
 };

 return (
  <View
   style={{
    marginTop: responsiveScreenHeight(-4),
    top: responsiveScreenHeight(3),
    left: responsiveScreenWidth(3)
   }}>
   <Menu
    contentStyle={{
     backgroundColor: Colors.white,
     elevation: 0,
     shadowRadius: 0,
     shadowColor: Colors.white,
     right: responsiveScreenWidth(1)
    }}
    visible={visible}
    onDismiss={closeMenu}
    anchor={<IconButton icon="dots-vertical" size={24} onPress={openMenu} />}>
    <TouchableOpacity
     onPress={() => {
      handleAction();
      props?.onPressView?.();
     }}
     style={styles.menuInnerBtnStyle}>
     <IconButton icon="eye" size={21} />
     <Menu.Item title="View" titleStyle={styles.menuTextStyle} />
    </TouchableOpacity>
    <Divider />
    <TouchableOpacity
     onPress={() => {
      handleAction();
      props?.onPressIntroCall?.();
     }}
     style={styles.menuInnerBtnStyle}>
     <IconButton icon="check-circle" size={21} />
     <Menu.Item title="Intro... Call" titleStyle={styles.menuTextStyle} />
    </TouchableOpacity>
    <Divider />
    <TouchableOpacity
     onPress={() => {
      handleAction();
      props?.onSharePress?.();
     }}
     style={styles.menuInnerBtnStyle}>
     <IconButton icon="share" size={21} />
     <Menu.Item title="Share" titleStyle={styles.menuTextStyle} />
    </TouchableOpacity>
    <Divider />
    <TouchableOpacity
     onPress={() => {
      handleAction();
      props?.onShelfPress?.();
     }}
     style={styles.menuInnerBtnStyle}>
     <IconButton icon="power" size={21} />
     <Menu.Item title="Shelf" titleStyle={styles.menuTextStyle} />
    </TouchableOpacity>
   </Menu>
  </View>
 );
}

const styles = StyleSheet.create({
 menuInnerBtnStyle: {
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  left: responsiveScreenWidth(5),
  alignSelf: 'center',
  alignItems: 'center'
 },
 menuTextStyle: {
  fontFamily: FontFamily.firaRegular,
  color: Colors.black,
  fontSize: 17
 }
});
