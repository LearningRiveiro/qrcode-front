import { getCookie } from "@/lib/helpers";
import { Product } from "@/lib/interfaces";
import { Plan } from "@/lib/zod";
import moment from "moment";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export interface QrUpdateOptions {
  toPrint?: Date;
  toStock?: Date;
}

export interface Company {
  id: string;
  name: string;
  address: {
    streetName: string;
    streetNumber: string;
    floor?: string;
    apartment?: string;
    postalCode: string;
    cityName: string;
    phone: string;
    countryId: string;
    countryName: string;
  };
  areaCode: string;
  phone: string;
  email: string;
  logoUrl: string;
  imagePublicId: string;
  createdAt: string;
  updatedAt: string;
  contacts: string;
  plans: Plan[];
  products: Product[];
}

interface CompanyName {
  name: string;
}

export interface QrCode {
  code: string;
  group: string;
  url: string | null;
  activatedAt: Date | null;
  isActive: boolean;
  company?: CompanyName;
  productId?: string;
}

export const generateCode = async (
  quantity: number,
  isVirtual: boolean,
  concept: string,
  planId: string,
  companyId: string | null,
  productId: string | null
) => {
  const token = await getCookie("accessToken");
  const today = moment().format("DD/MM/YYYY");

  concept = concept ? `${concept} - ${today}` : "";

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
          productId,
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

export const getQrCodesByGroup = async (group: string) => {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/qrcode/group/${group}`, {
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

export const updateQrCodesByGroupId = async (
  groupId: string,
  updates: {
    toPrint?: Date;
    toStock?: Date;
    isBlocked?: boolean;
  }
) => {
  const token = await getCookie("accessToken");

  try {
    const response = await fetch(`${BACK_URL}/qrcode/group/${groupId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessToken=${token}`,
      },
      body: JSON.stringify(updates),
      credentials: "include",
    });

    const data = await response.json();

    if (data.error) {
      return { error: data.message };
    }

    return data;
  } catch (error) {
    return { error, message: "Error al actualizar códigos" };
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
    console.error(error);
  }
};

export const createQrExcel = async (groupId: string) => {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/reports/qrexcel/${groupId}`, {
      method: "Get",
      headers: {
        Cookie: `accessToken=${token}`,
      },

      credentials: "include",
    });

    // console.log("Content-Type:", response.headers.get("Content-Type"));
    // console.log(
    //   "Content-Disposition:",
    //   response.headers.get("Content-Disposition")
    // );

    // ✅ NO json()

    if (response.status === 400) {
      return {
        error: response.statusText,
        message: "No existe el grupo indicado",
      };
    }

    return {
      data: response,
      ok: true,
    };
  } catch (error) {
    console.error(error);
    return { error: error, message: "Error al generar código" };
  }
};
