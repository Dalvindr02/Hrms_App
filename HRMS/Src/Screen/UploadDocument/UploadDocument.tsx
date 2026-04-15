import React from 'react';
import {
 SafeAreaView,
 Text,
 View,
 Image,
 TouchableOpacity
} from 'react-native';
import Colors from '../../Constants/Colors';
import TopHeader from '../../Component/TopHeader/TopHeader';
import {
 responsiveScreenHeight,
 responsiveScreenWidth
} from 'react-native-responsive-dimensions';
import { moderateScale } from 'react-native-size-matters';
import FontFamily from '../../Constants/FontFamily';
import { UPLOAD } from '../../Constants/Icons';
import DocumentPicker from 'react-native-document-picker';
import { showToast } from '../../Component/ShowMessages';
export default function UploadDocument() {
 const selectOneFile = async () => {
  //Opening Document Picker for selection of one file
  try {
   const res = await DocumentPicker.pick({
    type: [DocumentPicker.types.allFiles]
   });
   //Printing the log realted to the file
   console.warn('res : ' + JSON.stringify(res));
   const url = res[0].uri;
   console.warn('URI', url);
   //  SetaudioFile(url);
   //  SetSongName(res[0].name);
   console.warn('Type : ' + res[0].type);
  } catch (err) {
   //Handling any exception (If any)
   if (DocumentPicker.isCancel(err)) {
    //If user canceled the document selection
    showToast('Document Selection Cancel');
   } else {
    //For Unknown Error
    showToast('Unknown Error: ' + JSON.stringify(err));
    throw err;
   }
  }
 };
 return (
  <SafeAreaView
   style={{
    flex: 1,
    backgroundColor: Colors.white
   }}>
   <TopHeader heading={'Document'} />
   <View
    style={{
     width: moderateScale(230),
     height: moderateScale(200),
     justifyContent: 'center',
     alignItems: 'center',
     borderWidth: 1.4,
     borderStyle: 'dashed',
     borderColor: Colors.gray,
     padding: 8,
     alignSelf: 'center',
     marginTop: responsiveScreenHeight(9)
    }}>
    <TouchableOpacity
     activeOpacity={0.5}
     onPress={() => selectOneFile()}
     style={{ justifyContent: 'center', alignItems: 'center' }}>
     <Image
      style={{
       height: moderateScale(70),
       width: moderateScale(70),
       tintColor: Colors.green
      }}
      source={UPLOAD}
     />
     <Text
      allowFontScaling={false}
      style={{
       color: Colors.black,
       fontFamily: FontFamily.firaMedium,
       fontSize: 17,
       marginTop: responsiveScreenHeight(3)
      }}>
      Upload CV
     </Text>
    </TouchableOpacity>
   </View>
  </SafeAreaView>
 );
}
