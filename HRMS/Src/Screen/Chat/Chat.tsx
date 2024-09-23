import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import Loader from '../../Component/Loader';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Colors from '../../Constants/Colors';
import { useAppSelector } from '../../store';
import { useNavigation } from '@react-navigation/native';

const Communication = () => {
 const [loader, setLoader] = useState(true);
 const userData = useAppSelector((state) => state.dataStore.user);
 const navigation = useNavigation();

 const CHAT_URL =
  'https://maxxhrms.com/arrowchat/public/mobile?user_id=' + userData?.data?.id;
 useEffect(() => {
  console.warn('123 url', CHAT_URL + userData?.data?.id);
  setTimeout(() => {
   setLoader(false);
  }, 3000);
 }, []);

 return (
  <SafeAreaView style={styles.container}>
   <TopHeader heading={'Chat'} />
   {loader == true ? <Loader /> : null}

   <WebView
    showsVerticalScrollIndicator={false}
    source={{
     uri: CHAT_URL
    }}
    style={styles.webview}
   />
  </SafeAreaView>
 );
};

const styles = StyleSheet.create({
 container: {
  flex: 0.98,
  backgroundColor: Colors.white
 },
 webview: {
  flex: 1,
  backgroundColor: Colors.white
 }
});

export default Communication;
