import { cookies } from "next/headers";

export const getCookie = async (name: string) => {
  const cookieStore = cookies();
  const data = (await cookieStore).get(name);

  return data?.value;
};

export const formatDateToDDMMYYYY = (dateString: string | Date): string => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "Fecha inválida";
  }
  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};
