import React, { useReducer } from 'react';
import { View } from 'react-native';

import List from './List';
import Input from './Input';
import Title from './Title';
import { actionCreators, reducer, initialState } from './Todos';

export default function ToDoScreen() {
 const [state, dispatch] = useReducer(reducer, initialState);

 return (
  <View>
   <Title>To-Do List</Title>
   <Input
    placeholder={'Type a todo, then hit enter!'}
    onSubmitEditing={(title: any) => dispatch(actionCreators.add(title))}
   />
   <List
    items={state.items}
    onPressItem={(id: any) => dispatch(actionCreators.remove(id))}
   />
  </View>
 );
}
