
import { API_BASE_URL } from "./apiConfig";

export const updatePersonalDetailsApi = async (
  mobileNumber: string,
  pincode: string,
  salary: number,
  profession: string,
  paymentType: number,
  maritalStatus: string,
  dob: string,
  gender: string
) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/auth/update-personal-details`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobileNumber,
          pincode,
          salary,
          profession,
          paymentType,
          maritalStatus,
          dob,
          gender,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || data.status !== "SUCCESS") {
      throw new Error(
        data.message || "Unable to save personal details."
      );
    }

    return data;

  } catch (error) {
    console.error("Update Personal Details API Error:", error);
    throw error;
  }
};
