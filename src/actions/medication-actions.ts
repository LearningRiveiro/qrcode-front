"use server";
import { getCookie } from "@/lib/helpers";
import { CreateMedicationType, UpdateMedicationType } from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createMedication = async (values: CreateMedicationType) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/medication`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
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
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/medication/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};

export const findMedicationById = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/medication/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};

export const updateMedication = async (values: UpdateMedicationType) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/medication/${values.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    body: JSON.stringify(values),
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return {
    message: "Se ha actualizado el medicamento exitosamente",
    data,
    // medication: data,
  };
};
