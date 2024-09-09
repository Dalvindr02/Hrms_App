import { combineReducers } from '@reduxjs/toolkit';
import dataStoreReducer from '../Modules/dataStore';
import userLoginReducer from '../Modules/userLogin';
import userLogoutReducer from '../Modules/userLogout';
import getLeaveListReducer from '../Modules/getLeaveList';
import getApplyLeaveListReducer from '../Modules/getApplyLeaveList';
import applyUserLeaveReducer from '../Modules/applyUserLeave';
import getAvailabilityReducer from '../Modules/getAvailability';
import getEventReducer from '../Modules/getEvents';
import getPunchListReducer from '../Modules/getPunchList';
import getAttendanceReducer from '../Modules/getAttendance';
const rootReducer = combineReducers({
 dataStore: dataStoreReducer,
 userLogin: userLoginReducer,
 userLogout: userLogoutReducer,
 getLeaveList: getLeaveListReducer,
 getApplyLeaveList: getApplyLeaveListReducer,
 applyUserLeave: applyUserLeaveReducer,
 getAvailability: getAvailabilityReducer,
 getEvents: getEventReducer,
 getPunchList: getPunchListReducer,
 getAttendance: getAttendanceReducer
});
export default rootReducer;
