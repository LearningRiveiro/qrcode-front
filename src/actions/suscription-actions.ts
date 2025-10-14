import { getCookie } from "@/lib/helpers";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export async function fetchAllQrCodesByUser() {
  const token = await getCookie("accessToken");
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BACK_URL}/qrcode/all/users`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessToken=${token}`,
      },
      credentials: "include",
    }
  );

  const data = await response.json();

  if (data.error) {
    return { ok: false, error: data.message };
  }

  return { ok: true, data };
}

export async function fetchAllSuscriptions(take = 5, skip = 0) {
  const token = await getCookie("accessToken");

  try {
    const response = await fetch(
      `${BACK_URL}/suscriptions?take=${take}&skip=${skip}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Cookie: `accessToken=${token}`,
        },
        credentials: "include",
      }
    );

    const data = await response.json();

    if (data.error) {
      return { ok: false, error: data.message };
    }
    const suscriptions = data;

    return { ok: true, suscriptions };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Halgo salio mal" };
  }
}

export async function getSuscriptionById(id: string) {
  const token = await getCookie("accessToken");

  try {
    const response = await fetch(`${BACK_URL}/suscriptions/${id}`, {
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

    return { ok: true, suscription: data };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Halgo salio mal" };
  }
}

export const renewSuscriptionByGroup = async (
  id: string,
  planId: string,
  productId: string
) => {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/suscriptions/renew/group/${id}`, {
    method: "PATCH", // Use PUT method for updates
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    body: JSON.stringify({ planId, productId }),
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.error };
  }

  return { ok: true, data };
};

export async function getSuscriptionExpiringIn(days: number) {
  const token = await getCookie("accessToken");

  try {
    const response = await fetch(`${BACK_URL}/suscriptions/expires/${days}`, {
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

    return { ok: true, data };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Halgo salio mal" };
  }
}

// export const renewSuscription = async (id: string, planId: string) => {
//   const token = await getCookie("accessToken");

//   const response = await fetch(`${BACK_URL}/suscriptions/renew/${id}`, {
//     method: "PATCH", // Use PUT method for updates
//     headers: {
//       "Content-Type": "application/json",
//       Cookie: `accessToken=${token}`,
//     },
//     body: JSON.stringify(planId),
//     credentials: "include",
//   });

//   const data = await response.json();

//   if (data.error) {
//     return { error: data.message };
//   }

//   return { ok: true, data };
// };

export const sendNotificationsActions = async (
  days: number,
  suscriptions: unknown[]
) => {
  const token = await getCookie("accessToken");

  const response = await fetch(
    `${BACK_URL}/suscriptions/notifications/${days}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessToken=${token}`,
      },
      body: JSON.stringify(suscriptions),
      credentials: "include",
    }
  );

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return { ok: true, data };
};

export const verifyExpirationActions = async () => {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/suscriptions`, {
    method: "PATCH",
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

  return { ok: true, data };
};
