import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { BASE_URL } from '../Constants/ApiUrl';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data
export const userLogout = createAsyncThunk('userLogout', async (id) => {
 let token = await AsyncStorage.getItem('token');
 console.warn('token in redux', token);
 const headers = {
  Accept: 'application/json',
  Authorization: `Bearer ${token}`
 };
 return axios
  .get(`${BASE_URL}userLogout`, { headers }) // Use `${id}` directly in the URL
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
export const userLogoutReducer = createSlice({
 name: 'getuserTasks',
 initialState: { data: null, loading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(userLogout.pending, (state) => {
    state.loading = true;
   })
   .addCase(userLogout.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(userLogout.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default userLogoutReducer.reducer;
