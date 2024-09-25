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

export const reviseUserLeave = createAsyncThunk(
 'reviseUserLeave',
 async (id) => {
  console.warn('revuse api id', id);
  let token = await AsyncStorage.getItem('token');
  let userId = await AsyncStorage.getItem('userId');
  console.warn('token in redux', token);
  const headers = {
   Accept: 'application/json',
   Authorization: `Bearer ${token}`
  };
  return axios
   .get(`${BASE_URL}revise-leave/${id}`, { headers }) // Use `${id}` directly in the URL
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
export const reviseUserLeaveReducer = createSlice({
 name: 'reviseUserLeave',
 initialState: { data: null, reviseLoading: false, error: null },
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(reviseUserLeave.pending, (state) => {
    state.reviseLoading = true;
   })
   .addCase(reviseUserLeave.fulfilled, (state, action) => {
    state.reviseLoading = false;
    state.data = action.payload;
   })
   .addCase(reviseUserLeave.rejected, (state, action) => {
    state.reviseLoading = false;
    // state.error = action.error.message;
   });
 }
});
export default reviseUserLeaveReducer.reducer;
