
// const API_BASE_URL = "http://localhost/api";
import { API_BASE_URL } from "./apiConfig";

// export const sendOtpApi = async (mobileNumber: string) => {
//   try {
//     const response = await fetch(
//       `${API_BASE_URL}/auth/send-otp`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           mobileNumber: mobileNumber,
//         }),
//       }
//     );

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Unable to send OTP");
//     }

//     return data;

//   } 
//   // catch (error) {
//   //   console.error("Send OTP API Error:", error);
//   //   throw error;
//   // }
//   catch (error: any) {
//   console.error(
//     "Send OTP API Failed:",
//     error.message || "Unable to send OTP"
//   );

//   throw error;
// }
// };


export const sendOtpApi = async (mobileNumber: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/send-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mobileNumber,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to send OTP");
  }

  return data;
};


// export const verifyOtpApi = async (
//   mobileNumber: string,
//   otp: string
// ) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         mobileNumber,
//         otp,
//       }),
//     });

//     const data = await response.json();

//     if (!response.ok || data.status !== "SUCCESS") {
//       throw new Error(data.message || "OTP verification failed");
//     }

//     return data;

//   } 
//   // catch (error) {
//   //   console.error("Please enter valid otp:", error);
//   //   throw error;
//   // }
//   catch (error: any) {
//     console.error(
//         "Please enter valid otp:",
//         error.message
//     );

//     throw new Error(error.message || "Invalid OTP");
// }
// };


export const verifyOtpApi = async (
  mobileNumber: string,
  otp: string
) => {
  const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mobileNumber,
      otp,
    }),
  });

  const data = await response.json();

  if (!response.ok || data.status !== "SUCCESS") {
    throw new Error(data.message || "OTP verification failed");
  }

  return data;
};


