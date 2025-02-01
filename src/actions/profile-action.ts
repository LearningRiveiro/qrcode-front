"use server";

import { getCookie } from "../lib/helpers"; // Changed to relative path
import { CreateProfileType, UpdateProfileType } from "../lib/zod"; // Changed to relative path
import { revalidatePath } from "next/cache";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export async function fetchProfiles() {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/profile`, {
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
}

export const findProfileById = async (id: string) => {
  const token = await getCookie("accessToken"); // Changed to await
  const response = await fetch(`${BACK_URL}/profile/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    credentials: "include",
  }); // Removed credentials: "include"
  const data = await response.json();
  if (data.error) {
    return { error: data.message };
  }

  return data;
};

export const createProfile = async (values: CreateProfileType) => {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/profile`, {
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

  revalidatePath("/profile/");
  return data;
};

export const updateProfile = async (values: UpdateProfileType) => {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/profile/${values.id}`, {
    method: "PATCH", // Use PUT method for updates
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

  revalidatePath("/profile/");
  return data;
};

export const getProfileByCode = async (code: string) => {
  const response = await fetch(`${BACK_URL}/profile/code/${code}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};

export const getExtendedProfileByCode = async (
  code: string,
  password: string
) => {
  console.log(`${BACK_URL}/profile/code/${code}`);
  const response = await fetch(`${BACK_URL}/profile/code/${code}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ password }),
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return { data };
};
