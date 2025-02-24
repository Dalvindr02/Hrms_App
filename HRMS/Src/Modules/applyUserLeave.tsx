import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { BASE_URL } from '../Constants/ApiUrl';
import { ApiResponse, create } from 'apisauce';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data
type credential = {
 leaveBalance: number | string;
 userId: string | number;
 leaveType: string | number;
 dateFrom: string;
 dateTo: string;
 reason: string;
 timeFrom: string;
 timeTo: string;
 days: number | string;
 timeHours: number | string;
 time: number | string;
 paidUnpaid: number | string;
 createdAT: number | string;
};

export const applyUserLeave = createAsyncThunk(
 'applyUserLeave',
 async ({
  leaveBalance,
  leaveType,
  dateFrom,
  dateTo,
  reason,
  timeFrom,
  timeTo,
  days,
  timeHours,
  time,
  paidUnpaid,
  createdAT
 }: credential) => {
  let token = await AsyncStorage.getItem('token');
  const api = create({
   baseURL: '', // Specify your API base URL
   headers: {
    Accept: 'application/json',
    'Content-Type': 'multipart/form-data',
    Authorization: `Bearer ${token}`
   }
  });
  console.warn(
   '123 api params in apply leave',
   leaveBalance,
   leaveType,
   dateFrom,
   dateTo,
   reason,
   timeFrom,
   timeTo,
   days,
   timeHours,
   time,
   paidUnpaid,
   createdAT
  );
  let data = new FormData();
  data.append('leave_balance', leaveBalance);
  data.append('dateFrom', dateFrom);
  data.append('days', days);
  data.append('time_from', timeFrom);
  data.append('leave_type', leaveType);
  data.append('dateTo', dateTo);
  data.append('time_to', timeTo);
  data.append('reason', reason);
  data.append('time_hours', days);
  data.append('Time', time);
  data.append('paid_unpaid', paidUnpaid);
  data.append('created_at', createdAT);

  try {
   const response: any = await api.post(BASE_URL + 'apply-leave', data, {});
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
export const applyUserLeaveReducer = createSlice({
 name: 'getUserProfile',
 initialState: { data: [], loading: false, error: null } as any,
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(applyUserLeave.pending, (state) => {
    state.loading = true;
   })
   .addCase(applyUserLeave.fulfilled, (state, action) => {
    state.loading = false;
    state.data = action.payload;
   })
   .addCase(applyUserLeave.rejected, (state, action) => {
    state.loading = false;
    // state.error = action.error.message;
   });
 }
});
export default applyUserLeaveReducer.reducer;
