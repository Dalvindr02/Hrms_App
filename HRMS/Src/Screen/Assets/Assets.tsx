import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../Constants/Colors';
import TopHeader from '../../Component/TopHeader/TopHeader';
import Styles from './Styles';
import { useState } from 'react';
import { SafeAreaView } from 'react-native';
import AddAssets from './AddAssets';

export default function Assets() {
 const [showOverTime, setShowOverTime] = useState(false);
 const [modalVisible, setModalVisible] = useState(false);
 const data = [
  {
   id: 1,
   title: 'User1'
  },
  {
   id: 2,
   title: 'User2'
  },
  {
   id: 3,
   title: 'User3'
  },
  {
   id: 4,
   title: 'User4'
  }
 ];
 return (
  <SafeAreaView
   style={{
    flex: 1,
    backgroundColor: Colors.white
   }}>
   <TopHeader heading={'Assets'} />
   <TouchableOpacity
    onPress={() => setShowOverTime(!showOverTime)}
    activeOpacity={0.4}
    style={Styles.addButton}>
    <Text allowFontScaling={false} style={Styles.addButtonText}>
     Add {'+'}
    </Text>
   </TouchableOpacity>
   <AddAssets
    onPress={() => setShowOverTime(!showOverTime)}
    modalVisible={showOverTime}
    data={data}
   />
   <View style={Styles.mainView}>
    <Text allowFontScaling={false} style={Styles.headingText}>
     Assets Type
    </Text>
    <Text allowFontScaling={false} style={Styles.headingText}>
     Status
    </Text>
   </View>
  </SafeAreaView>
 );
}
