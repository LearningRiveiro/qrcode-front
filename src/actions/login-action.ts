import { LoginType } from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

// http://localhost:3001/api/auth/login

export const loginAction = async (value: LoginType) => {
  console.log(`${BACK_URL}/auth/login`);
  const response = await fetch(`${BACK_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(value),
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return {
      error: data.message,
    };
  }

  return {
    success: true,
    data,
  };
};
