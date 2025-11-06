//import { getCookie } from "@/lib/helpers";
"use server";

import { getCookie } from "@/lib/helpers";
import { CreatePlanType, UpdatePlanType } from "@/lib/zod";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const fetchAllPlans = async () => {
  const cookies = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/suscription-plan`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${cookies}`,
    },
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  // Devolvemos el array o el objeto de paginación completo,
  // que es lo que la tabla de administración espera.
  return data;
};

// >>> NUEVA FUNCIÓN: Para ser usada SÓLO por el formulario de creación de producto
export const getPlansForProductForm = async () => {
  const plansData = await fetchAllPlans();
  
  if (plansData.error) {
    return { 
      plans: [], 
      ok: false, 
      error: plansData.error 
    };
  }

  // Extraemos el array de planes. Maneja tanto la respuesta directa ([...])
  // como la paginada ({ data: [...] })
  const plansArray = plansData.data || plansData;

  return {
    plans: Array.isArray(plansArray) ? plansArray : [],
    ok: true,
  };
}
// <<< FIN NUEVA FUNCIÓN

export const fetchPlanById = async (id: string) => {
  const cookie = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/suscription-plan/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${cookie}`,
    },
  });

  const data = await response.json();

  return data;
};

export const createPlan = async (data: CreatePlanType) => {
  const cookie = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/suscription-plan`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${cookie}`,
    },
    body: JSON.stringify(data),
  });

  const plan = await response.json();
  if (plan.error) {
    return { error: plan.message };
  }

  return plan;
};

export const updatePlan = async (data: UpdatePlanType, id: string) => {
  const cookie = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/suscription-plan/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${cookie}`,
    },
    body: JSON.stringify(data),
  });

  const plan = await response.json();
  if (plan.error) {
    return { error: plan.message };
  }

  return plan;
};

export const deletePlan = async (id: string) => {
  const cookie = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/suscription-plan/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${cookie}`,
    },
  });

  const plan = await response.json();
  if (plan.error) {
    return { error: plan.message };
  }

  return plan;
};