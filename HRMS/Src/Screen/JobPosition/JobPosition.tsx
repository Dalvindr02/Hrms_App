import React, { useState } from 'react';
import { SafeAreaView, Text, View } from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import JobTitle from './JobComponents/JobTitle';
import Colors from '../../Constants/Colors';
import AboutJob from './JobComponents/AboutJob';
import Skills from './JobComponents/Skills';
import Document from './JobComponents/Documents';
export default function JobPosition() {
 const data = [
  { id: 1, title: 'item1' },
  { id: 2, title: 'item2' },
  { id: 3, title: 'item3' }
 ];
 const [isButton, setIsButton] = useState(0);
 return (
  <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
   <TopHeader heading={'Job Position'} />
   {isButton == 0 ? (
    <JobTitle data={data} onPressNext={() => setIsButton(1)} />
   ) : isButton == 1 ? (
    <AboutJob
     onPressBack={() => setIsButton(0)}
     onPressNext={() => setIsButton(2)}
    />
   ) : isButton == 2 ? (
    <Skills
     onPressBack={() => setIsButton(1)}
     onPressNext={() => setIsButton(3)}
    />
   ) : (
    isButton == 3 && <Document onPressBack={() => setIsButton(2)} />
   )}
  </SafeAreaView>
 );
}
