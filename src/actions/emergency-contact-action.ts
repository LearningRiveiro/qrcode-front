"use server";

import { getCookie } from "@/lib/helpers";
import {
  CreateEmergencyContactType,
  UpdateEmergencyContactType,
} from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createEmergencyContact = async (
  values: CreateEmergencyContactType
) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/emergency-contacts`, {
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

export const findEmergencyContactById = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/emergency-contacts/${id}`, {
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

export const deleteEmergencyContact = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/emergency-contacts/${id}`, {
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

export const updateEmergencyContact = async (
  values: UpdateEmergencyContactType
) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/emergency-contacts/${values.id}`, {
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
    message: "Se ha actualizado el contacto de emergencia exitosamente",
    data,
  };
};
