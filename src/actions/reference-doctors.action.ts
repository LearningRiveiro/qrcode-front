"use server";

import { getCookie } from "@/lib/helpers";
import {
  CreateReferenceDoctorType,
  UpdateReferenceDoctorType,
} from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createReferenceDoctor = async (
  values: CreateReferenceDoctorType
) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/reference-doctors`, {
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

export const findReferenceDoctorById = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/reference-doctors/${id}`, {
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

export const updateReferenceDoctor = async (
  values: UpdateReferenceDoctorType
) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/reference-doctors/${values.id}`, {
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
    message: "Se ha actualizado el médico de referencia exitosamente",
    data,
  };
};

export const deleteReferenceDoctor = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/reference-doctors/${id}`, {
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
