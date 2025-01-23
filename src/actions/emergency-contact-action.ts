import { CreateEmergencyContactType } from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createEmergencyContactAction = async (
  values: CreateEmergencyContactType
) => {
  const response = await fetch(`${BACK_URL}/emergency-contacts`, {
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

export const deleteEmergencyContactAction = async (id: string) => {
  const response = await fetch(`${BACK_URL}/emergency-contacts/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};
