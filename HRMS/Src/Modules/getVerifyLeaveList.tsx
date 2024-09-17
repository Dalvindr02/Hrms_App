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

export const getVerifyLeaveList = createAsyncThunk(
 'getVerifyLeaveList',
 async (id) => {
  let token = await AsyncStorage.getItem('token');
  let userId = await AsyncStorage.getItem('userId');
  console.warn('token in redux', token);
  const headers = {
   Accept: 'application/json',
   Authorization: `Bearer ${token}`
  };
  return axios
   .get(`${BASE_URL}verify-all-leave`, { headers }) // Use `${id}` directly in the URL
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
export const getVerifyLeaveListReducer = createSlice({
 name: 'getVerifyLeaveList',
 initialState: { data: null, loading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(getVerifyLeaveList.pending, (state) => {
    state.loading = true;
   })
   .addCase(getVerifyLeaveList.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(getVerifyLeaveList.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default getVerifyLeaveListReducer.reducer;
