"use server";
import { revalidatePath } from "next/cache";
import { getCookie } from "../lib/helpers"; // Changed to relative pathto

//

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export async function fetchAllCompanies() {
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

    const data = await response.json();

    if (data.error) {
      console.error(data.message);
      return { ok: false, error: data.message };
    }
    const companies = data;

    return { ok: true, companies };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Halgo salio mal" };
  }
}

export async function createCompany(formData: FormData) {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/companies`, {
      method: "POST",
      headers: {
        // "Content-Type": "application/json",
        Cookie: `accessToken=${token}`,
      },
      body: formData,
      credentials: "include",
    });

    const company = await response.json();

    return company;
  } catch (error) {
    console.error(error);
  }
}

export async function findCompanyById(id: string) {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/companies/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessToken=${token}`,
      },
      credentials: "include",
    });

    const data = await response.json();

    if (data.error) {
      return { ok: false, error: data.message };
    }
    const company = data;

    return { ok: true, company };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Halgo salio mal" };
  }
}

export async function updateCompany(formData: FormData, id: string) {
  const token = await getCookie("accessToken");
  try {
    const response = await fetch(`${BACK_URL}/companies/${id}`, {
      method: "PATCH",
      headers: {
        Cookie: `accessToken=${token}`,
      },
      body: formData,
      credentials: "include",
    });

    const company = await response.json();

    revalidatePath(`/admin/companies/${company.id}`);
    revalidatePath("/admin/companies", "page");

    return {
      success: true,
      company,
    };
  } catch (error) {
    console.error(error);
  }
}
