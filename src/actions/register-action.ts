import { RegisterType } from "@/lib/zod";

export const registerAction = async (value: RegisterType) => {
  const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

  const response = await fetch(`${BACK_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(value),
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
