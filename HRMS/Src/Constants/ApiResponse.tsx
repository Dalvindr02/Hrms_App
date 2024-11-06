import { showToast } from '../Component/ShowMessages';

export const handleResponse = (
 status: boolean,
 message: string,
 data: any,
 navigation?: any, // Optional
 screen?: string, // Optional
 saveData?: (data: any) => void // Optional function
) => {
 if (status) {
  showToast(message);

  // Only navigate if both navigation and screen are provided
  if (navigation && screen) {
   navigation?.navigate(screen);
  }

  // Safely call saveData only if it is defined
  saveData?.(data); // Using optional chaining to call saveData
 } else {
  showToast(message || 'Invalid Credentials');
 }
};
