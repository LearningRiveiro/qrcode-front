"use server";

import { getCookie } from "@/lib/helpers";
import { Country } from "@/lib/interfaces";
import { revalidatePath } from "next/cache";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const fetchActiveCountries = async () => {
  const response = await fetch(`${BACK_URL}/countries?active=true`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();

  return data;
};

export const fetchAllCountries = async () => {
  const response = await fetch(`${BACK_URL}/countries`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();

  return data;
};

export const toggleCountry = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/countries/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    credentials: "include",
  });

  const data = await response.json();

  revalidatePath("/admin/countries", "page");

  return data;
};

// *******************************************************
export const listCountries = async (): Promise<Country[]> => {
  const response = await fetch(`${BACK_URL}/countries?active=true`);
  if (!response.ok) {
    throw new Error("Countries not found");
  }
  const countries = await response.json();
  return countries;
};

export const getCountryById = async (id: string) => {
  const response = await fetch(`${BACK_URL}/countries/${id}`);
  if (!response.ok) {
    throw new Error("Countries not found");
  }
  const country = await response.json();

  return country;
};
