"use server";

import { getCookie } from "@/lib/helpers";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;
console.log(`${BACK_URL}/companies`);

export const fetchAllCompanies = async () => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/companies`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
  });
  const companies = await response.json();

  console.log(companies);

  return "ok";
};
