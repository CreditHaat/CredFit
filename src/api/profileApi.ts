
// const API_BASE_URL = "http://localhost/api";
import { API_BASE_URL } from "./apiConfig";

export const updateProfileApi = async (
  mobileNumber: string,
  firstName: string,
  lastName: string,
  pan: string,
  email: string
) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/update-profile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mobileNumber,
        firstName,
        lastName,
        pan,
        email,
      }),
    });

    const data = await response.json();

    if (!response.ok || data.status !== "SUCCESS") {
      throw new Error(data.message || "Unable to save user details");
    }

    return data;

  } catch (error) {
    console.error("Update Profile API Error:", error);
    throw error;
  }
};
