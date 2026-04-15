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
import getVerifyLeaveListReducer from '../Modules/getVerifyLeaveList';
import getUserVerifyLeaveReducer from '../Modules/getUserVerifyLeave';
import verifyUserLeaveReducer from '../Modules/verifyUserLeave';
import unVerifyUserLeaveReducer from '../Modules/unVerifyUserLeave';
import cancelUserLeaveReducer from '../Modules/cancelUserLeave';
import reviseUserLeaveReducer from '../Modules/reviseUserLeave';
import submitUserLeaveReducer from '../Modules/submitUserLeave';
import editUserLeaveReducer from '../Modules/editUserLeave';
import addUserJobReducer from '../Modules/addUserJob';
import getStateListReducer from '../Modules/getStateList';
import getCityListReducer from '../Modules/getCityList';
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
 getAttendance: getAttendanceReducer,
 getVerifyLeaveList: getVerifyLeaveListReducer,
 getUserVerifyLeave: getUserVerifyLeaveReducer,
 verifyUserLeave: verifyUserLeaveReducer,
 cancelUserLeave: cancelUserLeaveReducer,
 reviseUserLeave: reviseUserLeaveReducer,
 submitUserLeave: submitUserLeaveReducer,
 unVerifyUserLeave: unVerifyUserLeaveReducer,
 editUserLeave: editUserLeaveReducer,
 addUserJob: addUserJobReducer,
 getStateList: getStateListReducer,
 getCityList: getCityListReducer
});
export default rootReducer;
