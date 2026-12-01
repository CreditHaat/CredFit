import { API_BASE_URL } from "./apiConfig";

export const saveConsentApi = async (mobileNumber: string) => {
  const response = await fetch(`${API_BASE_URL}/consent/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mobileNumber,
      consentType: "BUREAU_ACCESS",
      consentStatus: "GRANTED",
    }),
  });

  const data = await response.json();

  if (!response.ok || data.status === "ERROR") {
    throw new Error(data.message || "Unable to save consent.");
  }

  return data;
};
