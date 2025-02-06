"use server";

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
  const response = await fetch(`${BACK_URL}/countries/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  revalidatePath("/admin/countries", "page");

  console.log(data);

  return data;
};
