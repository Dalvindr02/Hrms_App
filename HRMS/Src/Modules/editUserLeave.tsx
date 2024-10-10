import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { BASE_URL } from '../Constants/ApiUrl';
import { ApiResponse, create } from 'apisauce';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Define the async thunk for fetching user data
type credential = {
 days: string;
 dateFrom: string;
 dateTo: string;
 leaveType: string | number;
 reason: string;
 paidUnpaid: string;
 createdAt: string;
 empId: string;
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

export const editUserLeave = createAsyncThunk(
 'editUserLeave',
 async ({
  days,
  dateFrom,
  dateTo,
  leaveType,
  reason,
  paidUnpaid,
  createdAt,
  empId
 }: credential) => {
  console.warn('edit leave api params', {
   days,
   dateFrom,
   dateTo,
   leaveType,
   reason,
   paidUnpaid,
   createdAt,
   empId
  });
  let token = await AsyncStorage.getItem('token');
  const api = create({
   baseURL: '', // Specify your API base URL
   headers: {
    Accept: 'application/json',
    'Content-Type': 'multipart/form-data',
    Authorization: `Bearer ${token}`
   }
  });

  let data = new FormData();
  data.append('days', days);
  data.append('dateFrom', dateFrom);
  data.append('dateTo', dateTo);
  data.append('leave_type', leaveType);
  data.append('reason', reason);
  data.append('paid_unpaid', paidUnpaid);
  data.append('created_at', createdAt);
  data.append('emp_leave_id', empId);
  console.warn('all data', data);

  try {
   const response: ApiResponse<MyResponse> = await api.post(
    BASE_URL + 'edit-leave',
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
export const editUserLeaveReducer = createSlice({
 name: 'editUserLeave',
 initialState: { data: [], editLoading: false, error: null } as any,
 reducers: {},
 extraReducers: (builder) => {
  builder
   .addCase(editUserLeave.pending, (state) => {
    state.editLoading = true;
   })
   .addCase(editUserLeave.fulfilled, (state, action) => {
    state.editLoading = false;
    state.data = action.payload;
   })
   .addCase(editUserLeave.rejected, (state, action) => {
    state.editLoading = false;
    // state.error = action.error.message;
   });
 }
});
export default editUserLeaveReducer.reducer;
