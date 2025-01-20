"use server";

import { getCookie } from "@/lib/helpers";
import { CreateProfileType } from "@/lib/zod";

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

  if (!response.ok) {
    throw new Error("Failed to fetch user profile");
  }

  return response.json();
}

export const createProfile = async (values: CreateProfileType) => {
  const response = await fetch(`${BACK_URL}/profile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
    credentials: "include", // Ensure cookies are sent
  });

  const data = await response.json();

  if (data.error) {
    throw new Error(data.message);
  }

  return data;
};
