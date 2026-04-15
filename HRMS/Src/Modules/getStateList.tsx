import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL } from '../Constants/ApiUrl';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data

export const getStateList = createAsyncThunk('getStateList', async (id) => {
 let token = await AsyncStorage.getItem('token');
 let userId = await AsyncStorage.getItem('userId');
 console.warn('token in redux', token);
 const headers = {
  Accept: 'application/json',
  Authorization: `Bearer ${token}`
 };
 //http://127.0.0.1:8000/api/State_List_app?country_id=101
 return axios
  .get(`${BASE_URL}State_List_app?country_id=${id}`, { headers }) // Use `${id}` directly in the URL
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
export const getStateListReducer = createSlice({
 name: 'getStateList',
 initialState: { data: null, loading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(getStateList.pending, (state) => {
    state.loading = true;
   })
   .addCase(getStateList.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(getStateList.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default getStateListReducer.reducer;
