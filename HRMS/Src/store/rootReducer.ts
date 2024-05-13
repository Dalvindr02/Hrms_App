import { combineReducers } from '@reduxjs/toolkit';
import dataStoreReducer from '../Modules/dataStore';
import userLoginReducer from '../Modules/userLogin';
import userLogoutReducer from '../Modules/userLogout';
import getLeaveListReducer from '../Modules/getLeaveList';
import getApplyLeaveListReducer from '../Modules/getApplyLeaveList';
import applyUserLeaveReducer from '../Modules/applyUserLeave';
import getAvailabilityReducer from '../Modules/getAvailability';
const rootReducer = combineReducers({
 dataStore: dataStoreReducer,
 userLogin: userLoginReducer,
 userLogout: userLogoutReducer,
 getLeaveList: getLeaveListReducer,
 getApplyLeaveList: getApplyLeaveListReducer,
 applyUserLeave: applyUserLeaveReducer,
 getAvailability: getAvailabilityReducer
});
export default rootReducer;
