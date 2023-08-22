import React, { useState } from 'react';
import { Text, View, Button, TouchableOpacity } from 'react-native';

export default function Login() {
 const [status, setStatus] = useState(false);
 const [selectedItems, setSelectedItems] = useState([]);
 const data = [
  { id: 1, name: 'test' },
  { id: 2, name: 'test1' },
  { id: 3, name: 'hello' }
 ];

 return (
  <View
   style={{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
   }}>
   <View
    style={{
     width: '85%',
     height: '65%',
     justifyContent: 'center',
     alignItems: 'center'
    }}>
    {data.map((item, index) => {
     return (
      <View
       style={{
        width: '80%',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        margin: 7,
        backgroundColor: 'red',
        flexDirection: 'row',
        height: 75
       }}>
       <Text>{item.name}</Text>
       <TouchableOpacity onPress={() => setStatus(!status)}>
        <View
         style={{
          width: 30,
          height: 30,
          borderRadius: 20,
          justifyContent: 'center',
          alignItems: 'center',
          borderColor: 'blue',
          borderWidth: 2
         }}>
         {status == true ? (
          <View
           style={{
            width: 20,
            height: 20,
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'skyblue',
            alignSelf: 'center'
           }}></View>
         ) : null}
        </View>
       </TouchableOpacity>
      </View>
     );
    })}
   </View>
  </View>
 );
}
