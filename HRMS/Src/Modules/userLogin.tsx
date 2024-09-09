import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL } from '../Constants/ApiUrl';
import { ApiResponse, create } from 'apisauce';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data
type credential = {
 email: string;
 password: string;
};
interface UserData {
 created_at: string;
 email: string;
 id: number;
 name: string;
 remember: boolean;
 token: string;
 updated_at: string;
}

interface MyResponse {
 data: UserData;
 message: string;
 status: boolean;
}

export const userLogin = createAsyncThunk(
 'userLogin',
 async ({ email, password }: credential) => {
  console.warn('login api params', { email, password });
  const api = create({
   baseURL: '', // Specify your API base URL
   headers: {
    Accept: 'application/json',
    'Content-Type': 'multipart/form-data'
   }
  });

  let data = new FormData();
  data.append('email', email);
  data.append('password', password);
  console.warn('all data', data);

  try {
   const response: ApiResponse<MyResponse> = await api.post(
    BASE_URL + 'login',
    data,
    {}
   );
   console.warn('response from API', response?.data);

   // Check if response.data is defined before accessing its properties
   const token = response?.data?.data?.token;
   if (token) {
    AsyncStorage.setItem('token', token.toString());
   } else {
    console.error('Token not found in response');
   }

   return response;
  } catch (error) {
   console.warn('Error in login:', error);
   throw error;
  }
 }
);
// Define the user slice
export const userLoginReducer = createSlice({
 name: 'getUserProfile',
 initialState: { data: [], loading: false, error: null } as any,
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(userLogin.pending, (state) => {
    state.loading = true;
   })
   .addCase(userLogin.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(userLogin.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default userLoginReducer.reducer;
