"use server";

import { getCookie } from "@/lib/helpers";
import { CreateMedicalHistoryType, UpdateMedicalHistoryType } from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createMedicalHistory = async (
  values: CreateMedicalHistoryType
) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/medical-histories`, {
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
    return { error: data.message };
  }

  return data;
};

export const deleteMedicalHistory = async (id: string) => {
  const response = await fetch(`${BACK_URL}/medical-history/${id}`, {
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

export const findMedicalHistoryById = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/medical-histories/${id}`, {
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

export const updateMedicalHistory = async (
  values: UpdateMedicalHistoryType
) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/medical-histories/${values.id}`, {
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
    message: "Se han actualizado los datos de salud básicosexitosamente",
    data,
  };
};
