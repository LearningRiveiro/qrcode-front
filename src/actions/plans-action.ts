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

  const plans = await response.json();

  if (plans.error) {
    return { error: plans.message };
  }

  return plans;
};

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
