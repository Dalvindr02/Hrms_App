import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL } from '../Constants/ApiUrl';
import { ApiResponse, create } from 'apisauce';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data
type credential = {
 id: string | number;
 remark: string;
};

export const cancelUserLeave = createAsyncThunk(
 'cancelUserLeave',
 async ({ id, remark }: credential) => {
  let token = await AsyncStorage.getItem('token');
  console.warn('login api params', { id, remark });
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
    BASE_URL + `to-cancel-leave?leave_id=${id}&cancel_remark=${remark}`
   );
   console.warn('response from API', response);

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
export const cancelUserLeaveReducer = createSlice({
 name: 'getUserProfile',
 initialState: { data: [], loading: false, error: null } as any,
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(cancelUserLeave.pending, (state) => {
    state.loading = true;
   })
   .addCase(cancelUserLeave.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(cancelUserLeave.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default cancelUserLeaveReducer.reducer;
