import React, { useEffect, useState, useRef } from 'react';
import { BackHandler, SafeAreaView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import Loader from '../../Component/Loader';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Colors from '../../Constants/Colors';
import { useAppSelector } from '../../store';
import { useNavigation } from '@react-navigation/native';

const Communication = () => {
 const [loader, setLoader] = useState(true);
 const [canWebViewGoBack, setCanWebViewGoBack] = useState(false); // Track WebView navigation
 const userData = useAppSelector((state) => state.dataStore.user);
 const navigation = useNavigation();
 const webViewRef = useRef<any>(null); // WebView ref

 const CHAT_URL =
  'https://maxxhrms.com/arrowchat/public/mobile?user_id=' + userData?.data?.id;

 useEffect(() => {
  // Simulate loader delay
  setTimeout(() => {
   setLoader(false);
  }, 3000);
 }, []);

 // Handle Android hardware back button behavior
 useEffect(() => {
  const backAction = () => {
   if (canWebViewGoBack) {
    webViewRef.current.goBack(); // WebView navigates back
    return true; // Prevent default back action
   }
   return false; // Default back action (for app navigation)
  };

  const backHandler = BackHandler.addEventListener(
   'hardwareBackPress',
   backAction
  );

  return () => backHandler.remove(); // Clean up listener on unmount
 }, [canWebViewGoBack]);

 // Listen for changes in WebView's navigation state
 const handleNavigationStateChange = (navState: {
  canGoBack: boolean | ((prevState: boolean) => boolean);
 }) => {
  setCanWebViewGoBack(navState.canGoBack); // Update the WebView's ability to go back
 };

 return (
  <SafeAreaView style={styles.container}>
   {/* Conditionally render the header */}
   {!canWebViewGoBack && <TopHeader heading={'Chat'} />}
   {/* Hide the header when WebView can go back */}
   {loader ? <Loader /> : null}
   <WebView
    ref={webViewRef}
    showsVerticalScrollIndicator={false}
    source={{ uri: CHAT_URL }}
    style={styles.webview}
    onNavigationStateChange={handleNavigationStateChange} // Listen for navigation changes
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
  //   marginTop: '-10%'
 }
});

export default Communication;
