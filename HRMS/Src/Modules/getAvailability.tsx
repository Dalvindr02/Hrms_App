import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL, LIVE_URL } from '../Constants/ApiUrl';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data

export const getAvailability = createAsyncThunk(
 'getAvailability',
 async (id: any, month: any) => {
  let token = await AsyncStorage.getItem('token');
  let userId = await AsyncStorage.getItem('userId');
  console.warn('params in api', id, month);
  const headers = {
   Accept: 'application/json',
   Authorization: `Bearer ${token}`
  };
  // console.warn(`${BASE_URL}/availability`, id.id, id.month);
  return axios
   .get(`${LIVE_URL}availability/${userId}`, {
    headers
    // params: {
    //  user_id: id.id,
    //  month: id.month
    // }
   }) // Use `${id}` directly in the URL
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
export const getAvailabilityReducer = createSlice({
 name: 'getAvailability',
 initialState: { data: null, loading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(getAvailability.pending, (state) => {
    state.loading = true;
   })
   .addCase(getAvailability.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(getAvailability.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default getAvailabilityReducer.reducer;
