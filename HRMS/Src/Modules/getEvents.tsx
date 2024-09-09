import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { BASE_URL, LIVE_URL } from '../Constants/ApiUrl';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data

export const getEvent = createAsyncThunk('getEvent', async (id) => {
 let token = await AsyncStorage.getItem('token');
 let userId = await AsyncStorage.getItem('userId');

 console.warn('token in redux', token);
 const headers = {
  Accept: 'application/json',
  Authorization: `Bearer ${token}`
 };
 return axios
  .get(`${LIVE_URL}events/${userId}`, { headers }) // Use `${id}` directly in the URL
  .then((res) => {
   console.warn('res api', res.data);
   return res.data;
  })
  .catch((error) => {
   console.log(error);
   throw error;
  });
});
// Define the user slice
export const getEventReducer = createSlice({
 name: 'getEvent',
 initialState: { data: null, loading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(getEvent.pending, (state) => {
    state.loading = true;
   })
   .addCase(getEvent.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(getEvent.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default getEventReducer.reducer;
