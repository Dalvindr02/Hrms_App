import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosResponse } from 'axios';
import { BASE_URL } from '../Constants/ApiUrl';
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

export const getUserVerifyLeave = createAsyncThunk(
 'getUserVerifyLeave',
 async (id) => {
  let token = await AsyncStorage.getItem('token');
  console.warn('token in redux', token);
  const headers = {
   Accept: 'application/json',
   Authorization: `Bearer ${token}`
  };
  return axios
   .get(`${BASE_URL}verify-leave/${id}`, { headers }) // Use `${id}` directly in the URL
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
export const getUserVerifyLeaveReducer = createSlice({
 name: 'getUserVerifyLeave',
 initialState: { data: null, loadinData: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(getUserVerifyLeave.pending, (state) => {
    state.loadinData = true;
   })
   .addCase(getUserVerifyLeave.fulfilled, (state, action) => {
    state.loadinData = false;
    state.data = action.payload;
   })
   .addCase(getUserVerifyLeave.rejected, (state, action) => {
    state.loadinData = false;
    // state.error = action.error.message;
   });
 }
});
export default getUserVerifyLeaveReducer.reducer;
