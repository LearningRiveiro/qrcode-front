"use server";

const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

export const deleteEscaneo = async (id: string) => {
  const response = await fetch(`${BACK_URL}/escaneos/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};

export const createEscaneo = async (
  profileId: string,
  coordinates: [number, number]
) => {
  const response = await fetch(`${BACK_URL}/escaneos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      coordinates,
      profileId,
    }),
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }
};
