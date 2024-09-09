import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { BASE_URL, LIVE_URL } from '../Constants/ApiUrl';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data

export const getAttendance = createAsyncThunk('getAttendance', async (id) => {
 let token = await AsyncStorage.getItem('token');
 let userId = await AsyncStorage.getItem('userId');

 console.warn('token in redux', token);
 const headers = {
  Accept: 'application/json',
  Authorization: `Bearer ${token}`
 };
 return axios
  .get(`${LIVE_URL}attendence/${userId}`, { headers }) // Use `${id}` directly in the URL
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
export const getAttendanceReducer = createSlice({
 name: 'getAttendance',
 initialState: { data: null, punchLoading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(getAttendance.pending, (state) => {
    state.punchLoading = true;
   })
   .addCase(getAttendance.fulfilled, (state, action) => {
    state.punchLoading = false;
    state.data = action.payload;
   })
   .addCase(getAttendance.rejected, (state, action) => {
    state.punchLoading = false;
    // state.error = action.error.message;
   });
 }
});
export default getAttendanceReducer.reducer;
