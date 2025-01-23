import { CreateMedicationType } from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createMedication = async (values: CreateMedicationType) => {
  const response = await fetch(`${BACK_URL}/medication`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    console.log(data.message);
    return { error: data.message };
  }

  return data;
};

export const deleteMedication = async (id: string) => {
  const response = await fetch(`${BACK_URL}/medication/${id}`, {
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
