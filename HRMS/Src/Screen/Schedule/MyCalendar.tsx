import React, { useState, useCallback, useEffect } from 'react';
import {
 StyleSheet,
 Text,
 View,
 Button,
 TextInput,
 Platform
} from 'react-native';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import * as AddCalendarEvent from 'react-native-add-calendar-event';
import moment, { Moment } from 'moment';

const utcDateToString = (momentInUTC: Moment): string => {
 let s = moment.utc(momentInUTC).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]');
 return s;
};

export default function MyCalendar() {
 const [eventId, setEventId] = useState('');
 const [eventTitle] = useState('Lunch');
 const nowUTC = moment.utc();

 // Function to convert UTC date to string
 const utcDateToString = (date: moment.Moment) => {
  return date.toISOString();
 };
 useEffect(() => {
  if (Platform.OS === 'android') {
   request(PERMISSIONS.ANDROID.READ_CALENDAR).then((result) => {
    console.warn(`android calendar read permission: ${result}`);
   });
  }
 }, []);
 const data = [
  {
   id: 1,
   title: 'Event 1',
   startDate: utcDateToString(
    moment.utc().add(1, 'days').set({ hour: 10, minute: 0 })
   ),
   endDate: utcDateToString(
    moment.utc().add(1, 'days').set({ hour: 11, minute: 0 })
   ),
   notes: 'Event 1 description'
  },
  {
   id: 2,
   title: 'Event 2',
   startDate: utcDateToString(
    moment.utc().add(2, 'days').set({ hour: 13, minute: 0 })
   ),
   endDate: utcDateToString(
    moment.utc().add(2, 'days').set({ hour: 14, minute: 0 })
   ),
   notes: 'Event 2 description'
  },
  {
   id: 3,
   title: 'Event 3',
   startDate: utcDateToString(
    moment.utc().add(3, 'days').set({ hour: 15, minute: 0 })
   ),
   endDate: utcDateToString(
    moment.utc().add(3, 'days').set({ hour: 16, minute: 0 })
   ),
   notes: 'Event 3 description'
  }
 ];
 const addToCalendar = useCallback(() => {
  // Assuming data is your array of events

  // Map through the data array to create events
  data.forEach((event) => {
   const eventConfig: AddCalendarEvent.CreateOptions = {
    title: event.title,
    startDate: event.startDate,
    endDate: event.endDate,
    notes: event.notes
   };

   // Add the event to the calendar
   AddCalendarEvent.presentEventCreatingDialog(eventConfig)
    .then((eventInfo) => {
     console.log('Event created successfully:', eventInfo);
    })
    .catch((error) => {
     console.error('Error adding event to calendar:', error);
    });
  });
 }, [nowUTC]);
 1;
 const editCalendarEvent = useCallback(() => {
  const eventConfig = {
   eventId
  };

  request(
   Platform.select({
    ios: PERMISSIONS.IOS.CALENDARS,
    default: PERMISSIONS.ANDROID.WRITE_CALENDAR
   })
  )
   .then((result) => {
    if (result !== RESULTS.GRANTED) {
     throw new Error(`No permission: ${result}`);
    }
    return AddCalendarEvent.presentEventEditingDialog(eventConfig);
   })
   .then((eventInfo) => {
    console.warn(JSON.stringify(eventInfo));
   })
   .catch((error: string) => {
    // handle error such as when user rejected permissions
    console.warn(error);
   });
 }, [eventId]);

 const showCalendarEvent = useCallback(() => {
  const eventConfig: AddCalendarEvent.ViewOptions = {
   eventId,
   allowsEditing: true,
   allowsCalendarPreview: true,
   navigationBarIOS: {
    translucent: false,
    tintColor: 'orange',
    barTintColor: 'orange',
    backgroundColor: 'green',
    titleColor: 'blue'
   }
  };

  request(
   Platform.select({
    ios: PERMISSIONS.IOS.CALENDARS,
    default: PERMISSIONS.ANDROID.READ_CALENDAR
   })
  )
   .then((result) => {
    if (result !== RESULTS.GRANTED) {
     throw new Error(`No permission: ${result}`);
    }
    return AddCalendarEvent.presentEventViewingDialog(eventConfig);
   })
   .then((eventInfo) => {
    console.warn(JSON.stringify(eventInfo));
   })
   .catch((error: string) => {
    // handle error such as when user rejected permissions
    console.warn(error);
   });
 }, [eventId]);

 return (
  <View style={styles.container}>
   <Text style={styles.welcome}>Event title: {eventTitle}</Text>
   <Text>date: {moment.utc(nowUTC).local().format('lll')}</Text>

   <Button onPress={addToCalendar} title="Add to calendar" />
   <TextInput
    style={styles.input}
    placeholder="enter event "
    onChangeText={setEventId}
    value={eventId}
   />
   <Button onPress={editCalendarEvent} title="Edit event with this id" />
   {/* <Button onPress={showCalendarEvent} title="Show event with this id" /> */}
  </View>
 );
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#F5FCFF'
 },
 welcome: {
  fontSize: 20,
  textAlign: 'center',
  margin: 10
 },
 instructions: {
  textAlign: 'center',
  color: '#333333',
  marginBottom: 5
 },
 input: {
  height: 40,
  width: '80%',
  marginTop: 30,
  padding: 10,
  marginHorizontal: 15,
  borderWidth: 1,
  borderColor: '#666'
 },
 button: {
  marginVertical: 10
 }
});
