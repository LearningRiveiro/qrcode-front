"use server";

import { getCookie } from "@/lib/helpers";
import { CreateProfileType } from "@/lib/zod";
import { revalidatePath } from "next/cache";

interface VerifyPasswordData {
  code: string;
  password: string;
}

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export async function fetchProfiles() {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/profile`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`, // Pass the token manually
    },
    credentials: "include", // Ensure cookies are sent
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
}

export const createProfile = async (values: CreateProfileType) => {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/profile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    body: JSON.stringify(values),
    credentials: "include", // Ensure cookies are sent
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  revalidatePath("/profile/");
  return data;
};

export const findProfileById = async (id: string) => {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/profile/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    credentials: "include", // Ensure cookies are sent
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};

export const verifyProfilePassword = async ({
  code,
  password,
}: VerifyPasswordData) => {
  return { code, password };

  return true;
};

export const findProfileByCode = async (code: string) => {
  const response = await fetch(`${BACK_URL}/profile/code/${code}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // Ensure cookies are sent
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};
