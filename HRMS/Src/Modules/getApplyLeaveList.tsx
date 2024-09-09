import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL, LIVE_URL } from '../Constants/ApiUrl';
import { ApiResponse, create } from 'apisauce';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data

export const getApplyLeaveList = createAsyncThunk(
 'getApplyLeaveList',
 async (id) => {
  let token = await AsyncStorage.getItem('token');
  console.warn('token in redux', token);
  const headers = {
   Accept: 'application/json',
   Authorization: `Bearer ${token}`
  };
  return axios
   .get(`${BASE_URL}leave-type`, { headers }) // Use `${id}` directly in the URL
   .then((res) => {
    console.warn('res api', res.data);
    return res.data;
   })
   .catch((error) => {
    console.log(error);
    throw error;
   });
 }
);
// Define the user slice
export const getApplyLeaveListReducer = createSlice({
 name: 'getApplyLeaveList',
 initialState: { data: null, loading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(getApplyLeaveList.pending, (state) => {
    state.loading = true;
   })
   .addCase(getApplyLeaveList.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(getApplyLeaveList.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default getApplyLeaveListReducer.reducer;
