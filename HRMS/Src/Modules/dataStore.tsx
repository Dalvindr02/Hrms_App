import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store/store';
type UserState = {
 data?: {
  created_at?: string;
  email?: string;
  id?: number;
  name?: string;
  remember?: boolean;
  token?: string;
  updated_at?: string;
 };

 userInfo?: {
  photo?: string | null;
  nickname?: string;
  name?: string;
  fun_photo?: string | null;
  last_name?: string;
  father_name?: string;
  email?: string;
  personal_email?: string;
  mobile_no?: string;
  date_of_birth?: string;
  gender?: string | number;
  marital?: string | number;
  parmanent_address?: string;
  correspondence_address?: string;
  country?: string | null;
  state?: string | null;
  city?: string | null;
  same?: number;
  pincode?: string | null;
  country_2?: number;
  state_2?: number;
  city_2?: number;
  pincode_2?: number;
  locationname?: string | null;
  phone?: string;
  position?: string;
  position_hire?: string;
 };
 user_role?: string | null;
};
export type SliceState = {
 user: UserState;
 userInfo: UserState;
 user_role: UserState;
};

// Define the initial state using that type
const initialState: SliceState = {
 user: {},
 userInfo: {},
 user_role: {}
};

const dataStoreSlice = createSlice({
 name: 'dataStore',
 initialState,
 reducers: {
  saveLoginData: (state, action: PayloadAction<UserState>) => {
   state.user = action.payload;
   console.warn('data store in redux', state.user);
  }
 }
});

export const { saveLoginData } = dataStoreSlice.actions;

export default dataStoreSlice.reducer;
