// //open browser link
// import {
//  Alert,
//  Platform,
//  StatusBar,
//  Linking,
//  StatusBarStyle,
//  Dimensions
// } from 'react-native';
// import { InAppBrowser } from 'react-native-inappbrowser-reborn';

// const sleep = (timeout: number) =>
//  new Promise<void>((resolve) => setTimeout(resolve, timeout));

// export const openLink = async (
//  url: string,
//  statusBarStyle: StatusBarStyle,
//  animated = true
// ) => {
//  try {
//   const { width, height } = Dimensions.get('window');
//   if (await InAppBrowser.isAvailable()) {
//    // A delay to change the StatusBar when the browser is opened
//    const delay = animated && Platform.OS === 'ios' ? 400 : 0;
//    setTimeout(() => StatusBar.setBarStyle('light-content'), delay);
//    const result = await InAppBrowser.open(url, {
//     // iOS Properties
//     dismissButtonStyle: 'cancel',
//     preferredBarTintColor: '#453AA4',
//     preferredControlTintColor: 'white',
//     readerMode: true,
//     animated,
//     modalPresentationStyle: 'formSheet',
//     modalTransitionStyle: 'flipHorizontal',
//     modalEnabled: true,
//     enableBarCollapsing: true,
//     formSheetPreferredContentSize: {
//      width: width - width / 6,
//      height: height - height / 6
//     },
//     // Android Properties
//     showTitle: true,
//     toolbarColor: '#6200EE',
//     secondaryToolbarColor: 'black',
//     navigationBarColor: 'black',
//     navigationBarDividerColor: 'white',
//     enableUrlBarHiding: true,
//     enableDefaultShare: true,
//     forceCloseOnRedirection: false,
//     // Specify full animation resource identifier(package:anim/name)
//     // or only resource name(in case of animation bundled with app).
//     animations: {
//      startEnter: 'slide_in_right',
//      startExit: 'slide_out_left',
//      endEnter: 'slide_in_left',
//      endExit: 'slide_out_right'
//     },
//     headers: {
//      'my-custom-header': 'my custom header value'
//     },
//     hasBackButton: true,
//     browserPackage: undefined,
//     showInRecents: true,
//     includeReferrer: true
//    });
//    // A delay to show an alert when the browser is closed
//    await sleep(800);
//    Alert.alert('Response', JSON.stringify(result));
//   } else {
//    Linking.openURL(url);
//   }
//  } catch (error) {
//   await sleep(50);
//   const errorMessage = (error as Error).message || (error as string);
//   Alert.alert(errorMessage);
//  } finally {
//   // Restore the previous StatusBar of the App
//   StatusBar.setBarStyle(statusBarStyle);
//  }
// };

// export const getDeepLink = (path = '') => {
//  const scheme = 'my-demo';
//  const prefix =
//   Platform.OS === 'android' ? `${scheme}://demo/` : `${scheme}://`;
//  return prefix + path;
// };

// export const tryDeepLinking = async () => {
//  const loginUrl = 'https://proyecto26.github.io/react-native-inappbrowser/';
//  const redirectUrl = getDeepLink();
//  const url = `${loginUrl}?redirect_url=${encodeURIComponent(redirectUrl)}`;
//  try {
//   if (await InAppBrowser.isAvailable()) {
//    const result = await InAppBrowser.openAuth(url, redirectUrl, {
//     // iOS Properties
//     ephemeralWebSession: false,
//     // Android Properties
//     showTitle: false,
//     enableUrlBarHiding: true,
//     enableDefaultShare: false
//    });
//    await sleep(800);
//    Alert.alert('Response', JSON.stringify(result));
//   } else {
//    Alert.alert('InAppBrowser is not supported :/');
//   }
//  } catch (error) {
//   console.error(error);
//   Alert.alert('Something’s wrong with the app :(');
//  }
// };

// //open browser in-App
// import React, { useEffect, useCallback, useState } from 'react';
// import {
//  Platform,
//  StatusBar,
//  StyleSheet,
//  Text,
//  TextInput,
//  View,
//  Button,
//  SafeAreaView,
//  StatusBarStyle,
//  useColorScheme,
//  ScrollView
// } from 'react-native';
// import { openLink, tryDeepLinking } from './Utils';
// import { InAppBrowser } from 'react-native-inappbrowser-reborn';
// import { Colors } from 'react-native/Libraries/NewAppScreen';

// const instructions = Platform.select({
//  ios: 'Press Cmd+R to reload,\n' + 'Cmd+D or shake for dev menu',
//  android:
//   'Double tap R on your keyboard to reload,\n' +
//   'Shake or press menu button for dev menu'
// });

// const App = () => {
//  const [url, setUrl] = useState('https://reactnative.dev');
//  const [statusBarStyle] = useState<StatusBarStyle>('dark-content');

//  useEffect(() => {
//   InAppBrowser.mayLaunchUrl('https://reactnative.dev', []);
//  }, []);

//  const onOpenLink = useCallback(async () => {
//   await openLink(url, statusBarStyle);
//  }, [url, statusBarStyle]);

//  const isDarkMode = useColorScheme() === 'dark';

//  const backgroundStyle = {
//   backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
//   flex: 1,
//   height: '100%'
//  };

//  return (
//   <SafeAreaView style={backgroundStyle}>
//    <StatusBar barStyle={statusBarStyle} />
//    <ScrollView
//     contentInsetAdjustmentBehavior="automatic"
//     contentContainerStyle={backgroundStyle}>
//     <View style={styles.container}>
//      <Text style={styles.welcome}>
//       {'Welcome InAppBrowser\nfor React Native!'}
//      </Text>
//      <Text style={styles.instructions}>Type the url</Text>
//      <TextInput
//       style={styles.urlInput}
//       onChangeText={(text) => setUrl(text)}
//       value={url}
//      />
//      <View style={styles.openButton}>
//       <Button title="Open link" onPress={onOpenLink} />
//      </View>
//      <View style={styles.openButton}>
//       <Button title="Try deep linking" onPress={tryDeepLinking} />
//      </View>
//      <Text style={styles.instructions}>{instructions}</Text>
//     </View>
//    </ScrollView>
//   </SafeAreaView>
//  );
// };

// const styles = StyleSheet.create({
//  container: {
//   flex: 1,
//   justifyContent: 'center',
//   alignItems: 'center',
//   backgroundColor: '#F5FCFF',
//   padding: 30,
//   height: '100%'
//  },
//  welcome: {
//   fontSize: 20,
//   textAlign: 'center',
//   margin: 10
//  },
//  instructions: {
//   textAlign: 'center',
//   color: '#333333',
//   marginBottom: 5
//  },
//  urlInput: {
//   height: 40,
//   width: '100%',
//   borderColor: 'gray',
//   borderWidth: 1
//  },
//  openButton: {
//   paddingTop: Platform.OS === 'ios' ? 0 : 20,
//   paddingBottom: Platform.OS === 'ios' ? 0 : 20
//  }
// });

// export default App;
