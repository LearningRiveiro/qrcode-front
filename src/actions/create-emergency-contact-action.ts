import { CreateEmergencyContactType } from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createEmergencyContactAction = async (
  values: CreateEmergencyContactType
) => {
  const response = await fetch(`${BACK_URL}/emergency-contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};
