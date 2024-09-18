import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL } from '../Constants/ApiUrl';
import { ApiResponse, create } from 'apisauce';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data
type credential = {
 id: string | number;
};

export const submitUserLeave = createAsyncThunk(
 'submitUserLeave',
 async ({ id }: credential) => {
  let token = await AsyncStorage.getItem('token');
  console.warn('login api params', id);
  const api = create({
   baseURL: '', // Specify your API base URL
   headers: {
    Accept: 'application/json',
    'Content-Type': 'multipart/form-data',
    Authorization: `Bearer ${token}`
   }
  });

  //   let data = new FormData();
  //   data.append('email', email);
  //   data.append('password', password);
  //   console.warn('all data', data);

  try {
   const response: ApiResponse<any> = await api.post(
    BASE_URL + `to-submit-verified-leave/${id}`
   );
   console.warn('response from API', response?.data);

   // Check if response.data is defined before accessing its properties
   //  const token = response?.data?.data?.token;
   //  if (token) {
   //   AsyncStorage.setItem('token', token.toString());
   //  } else {
   //   console.error('Token not found in response');
   //  }

   return response;
  } catch (error) {
   console.warn('Error in login:', error);
   throw error;
  }
 }
);
// Define the user slice
export const submitUserLeaveReducer = createSlice({
 name: 'getUserProfile',
 initialState: { data: [], submitLoading: false, error: null } as any,
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(submitUserLeave.pending, (state) => {
    state.submitLoading = true;
   })
   .addCase(submitUserLeave.fulfilled, (state, action) => {
    state.submitLoading = false;
    state.data = action.payload;
   })
   .addCase(submitUserLeave.rejected, (state, action) => {
    state.submitLoading = false;
    // state.error = action.error.message;
   });
 }
});
export default submitUserLeaveReducer.reducer;
