import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL } from '../Constants/ApiUrl';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data

export const addUserJob = createAsyncThunk('addUserJob', async (id) => {
 let token = await AsyncStorage.getItem('token');
 let userId = await AsyncStorage.getItem('userId');
 console.warn('token in redux', token);
 const headers = {
  Accept: 'application/json',
  Authorization: `Bearer ${token}`
 };
 return axios
  .get(`${BASE_URL}add_job`, { headers })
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
export const addUserJobReducer = createSlice({
 name: 'addUserJob',
 initialState: { data: null, loading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(addUserJob.pending, (state) => {
    state.loading = true;
   })
   .addCase(addUserJob.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(addUserJob.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default addUserJobReducer.reducer;
