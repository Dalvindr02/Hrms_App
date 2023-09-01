import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import {
 Alert,
 Image,
 SafeAreaView,
 ScrollView,
 Text,
 TextInput,
 TouchableOpacity,
 View
} from 'react-native';
import Styles from './Styles';
import { EDITIMAGE, EditNAME, USER } from '../../Constants/Icons';
import FontFamily from '../../Constants/FontFamily';
import { moderateScale } from 'react-native-size-matters';
import ImagePicker from 'react-native-image-crop-picker';
import Colors from '../../Constants/Colors';
import { setAdjustNothing } from 'rn-android-keyboard-adjust';
const Profile = () => {
 const navigation = useNavigation<any>();
 const [focused, setFocused] = useState(false);
 const [avatarSource, setAvatarSource] = useState('');
 const [uriResponse, seturiResponse] = useState('');
 const inputRef = useRef<any>(null);
 React.useEffect(() => {
  setAdjustNothing();
 }, []);
 const _pickImagefromCamera = () => {
  ImagePicker.openCamera({
   width: 400,
   height: 300,
   cropping: true,
   includeBase64: true,
   freeStyleCropEnabled: true
  }).then((response) => {
   let source: any = { uri: response.path };
   setAvatarSource(source);
   seturiResponse(response.path);
   console.warn('mkm', avatarSource);
   console.warn('uri', uriResponse);
  });
 };
 const _pickImage = () => {
  ImagePicker.openPicker({
   width: 300,
   height: 400,
   cropping: true,
   includeBase64: true,
   freeStyleCropEnabled: true
  }).then((response) => {
   let source: any = { uri: response.path };
   setAvatarSource(source);
   seturiResponse(response.path);
   console.warn('mkm', avatarSource);
   console.warn('uri', uriResponse);
  });
 };
 const customAlert = () => {
  Alert.alert(
   '',
   'Choose Image From',
   [
    {
     text: 'Cancel',
     onPress: () => console.log('Cancel Pressed'),
     style: 'cancel'
    },
    {
     text: 'Take Photo',
     onPress: () => _pickImagefromCamera()
    },
    { text: 'Choose from Gallery', onPress: () => _pickImage() }
   ],
   { cancelable: false }
  );
 };
 return (
  <SafeAreaView style={Styles.container}>
   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={Styles.container}>
     <View style={Styles.topView}>
      <Text allowFontScaling={false} style={Styles.headingText}>
       Hello,{'\n'}User !
      </Text>
      <View style={Styles.imageView}>
       <Image style={Styles.imageStyle} source={USER} />
      </View>
     </View>
     <Text allowFontScaling={false} style={Styles.profileText}>
      Profile Details
     </Text>
     <View style={Styles.mapView}>
      <View style={Styles.editView}>
       <View>
        <Text
         allowFontScaling={false}
         style={[Styles.headingText, { fontFamily: FontFamily.poppinRegular }]}>
         # 506
        </Text>
        <Text allowFontScaling={false} style={Styles.codeText}>
         E-Code
        </Text>
       </View>
       <View style={Styles.editIconView}>
        {uriResponse == '' ? (
         <Image style={Styles.editImage} source={USER} />
        ) : (
         <Image style={Styles.editImage} source={{ uri: uriResponse }} />
        )}
        <TouchableOpacity style={Styles.editBtn} onPress={() => customAlert()}>
         <Image style={Styles.editIcon} source={EDITIMAGE} />
        </TouchableOpacity>
       </View>
      </View>
      <View style={{ height: 25 }} />
      <View style={Styles.textInputView}>
       <TextInput
        placeholder="UserName"
        placeholderTextColor={Colors.black}
        style={Styles.inputStyle}
        allowFontScaling={false}
        ref={inputRef}
       />
       <TouchableOpacity onPress={() => inputRef.current.focus()}>
        <Image style={Styles.editIcon} source={EditNAME} />
       </TouchableOpacity>
      </View>

      <View style={Styles.viewStyle}>
       <Text allowFontScaling={false} style={Styles.userText}>
        User
       </Text>
      </View>
      <View style={Styles.viewStyle}>
       <Text allowFontScaling={false} style={Styles.userText}>
        user@maxxmann.com
       </Text>
      </View>
      <View style={Styles.viewStyle}>
       <Text allowFontScaling={false} style={Styles.userText}>
        +91 8877665545
       </Text>
      </View>
      <View style={Styles.viewStyle}>
       <Text
        allowFontScaling={false}
        style={[Styles.userText, { fontSize: 13 }]}>
        198-sector 119, phase 112, Chandigarh, 160022
       </Text>
      </View>
      <TouchableOpacity style={Styles.saveBtn}>
       <Text allowFontScaling={false} style={Styles.saveText}>
        Save
       </Text>
      </TouchableOpacity>
      <View style={{ height: 15 }} />
     </View>
    </View>
    <View style={{ height: moderateScale(25) }} />
   </ScrollView>
  </SafeAreaView>
 );
};
export default Profile;
