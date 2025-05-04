import { getCookie } from "@/lib/helpers";
import moment from "moment";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export interface Company {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  logoUrl: string;
  imagePublicId: string;
  createdAt: string;
  updatedAt: string;
  contacts: string;
}

export const generateCode = async (
  quantity: number,
  isVirtual: boolean,
  concept: string,
  planId: string,
  companyId: string | null
) => {
  const token = await getCookie("accessToken");
  const today = moment().format("DD/MM/YYYY");
  concept = `${concept} - ${today}`;

  console.log({ concept, planId, companyId });
  try {
    const response = await fetch(
      `${BACK_URL}/qrcode/${quantity}?isVirtual=${isVirtual}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: `accessToken=${token}`,
        },
        body: JSON.stringify({
          concept,
          planId,
          companyId,
        }),

        credentials: "include",
      }
    );
    const data = await response.json();

    if (data.error) {
      return { error: data.message };
    }

    return data;
  } catch (error) {
    return { error: error, message: "Error al generar código" };
  }
};

export const getQrCodes = async () => {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/qrcode`, {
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
  } catch (error) {
    return { error: error, message: "Error al generar código" };
  }
};

export const getDistinctGroups = async () => {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/qrcode/groups`, {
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
  } catch (error) {
    return { error: error, message: "Error al generar código" };
  }
};

export const getCompanies = async () => {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/companies`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessToken=${token}`,
      },
      credentials: "include",
    });
    const companies = await response.json();

    return companies;
  } catch (error) {
    console.log(error);
  }
};
