import { getCookie } from "@/lib/helpers";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const generateCode = async (quantity: number) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/qrcode/${quantity}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },

    credentials: "include",
  });
  const data = await response.json();

  if (data.error) {
    console.log(data.message);
    return { error: data.message };
  }
  console.log(data);
  return data;
};
