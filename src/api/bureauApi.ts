// import { API_BASE_URL } from "./apiConfig";

// export const fetchExperianApi = async (
//   mobileNumber: string,
//   firstName: string,
//   lastName: string,
//   pan: string,
//   email: string
// ) => {
//   const response = await fetch(`${API_BASE_URL}/bureau/fetch`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       mobileNumber,
//       firstName,
//       lastName,
//       pan,
//       email,
//     }),
//   });

//   const data = await response.json();

//   if (!response.ok || data.status === "ERROR") {
//     throw new Error(
//       data.message || "Unable to fetch Experian report."
//     );
//   }

//   return data;
// };

//new updated code

import { API_BASE_URL } from "./apiConfig";

export const fetchExperianApi = async (
  mobileNumber: string
) => {
  const response = await fetch(`${API_BASE_URL}/bureau/fetch`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mobileNumber,
    }),
  });

  const data = await response.json();

  if (!response.ok || data.status === "ERROR") {
    throw new Error(
      data.message || "Unable to fetch Experian report."
    );
  }

  return data;
};
