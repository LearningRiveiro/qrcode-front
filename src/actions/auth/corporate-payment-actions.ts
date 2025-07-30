import { getCookie } from "@/lib/helpers";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const createCorporatePayment = async (
  orderId: string,
  transactionAmount: number,
  notes: string,
  paymentMethod: string
) => {
  const cookies = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/payments/corporate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${cookies}`,
    },
    body: JSON.stringify({
      orderId,
      transactionAmount,
      paymentMethod,
      notes,
    }),
    credentials: "include",
  });

  const data = await response.json();

  return data;
};
