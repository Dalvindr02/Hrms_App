import { create } from 'apisauce';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create the API instance
const api = create({
 baseURL: '', // Specify your API base URL
 headers: {
  Accept: 'application/json',
  'Content-Type': 'multipart/form-data'
 }
});

// Add a request interceptor to include the token in every request
api.addAsyncRequestTransform(async (request) => {
 const token = await AsyncStorage.getItem('token');

 // Ensure request.headers is defined
 if (!request.headers) {
  request.headers = {};
 }

 if (token) {
  request.headers['Authorization'] = `Bearer ${token}`;
 }
});

export default api;
