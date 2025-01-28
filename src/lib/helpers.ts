"use server";
// import Swal, { SweetAlertIcon, SweetAlertResult } from "sweetalert2";
import moment from "moment";

import { cookies } from "next/headers";

export const getCookie = async (name: string) => {
  const cookieStore = cookies();
  const data = (await cookieStore).get(name);

  return data?.value;
};

// export const formatDateToDDMMYYYY = (dateString: string | Date): string => {
//   const date = new Date(dateString);
//   if (isNaN(date.getTime())) {
//     return "Fecha inválida";
//   }
//   return date.toLocaleDateString("es-ES", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

export const convertToDDMMYYYY = async (
  isoDateString: string
): Promise<string> => {
  const date = await moment(isoDateString);

  // Verificamos si la fecha es válida
  if (!date.isValid()) {
    throw new Error("Fecha no válida");
  }

  return date.format("YYYY-MM-DD"); // Devuelve la fecha en formato dd/mm/aaaa
};

export const convertToISO = async (dateString: string): Promise<string> => {
  // Suponemos que dateString está en formato dd/mm/aaaa
  const date = await moment(dateString, "YYYY-MM-DD");

  // Verificamos si la fecha es válida
  if (!date.isValid()) {
    throw new Error("Fecha no válida");
  }

  return date.toISOString(); // Devuelve la fecha en formato ISO 8601
};

// interface AlertOptions {
//   title?: string;
//   text?: string;
//   icon?: SweetAlertIcon; // Tipo específico de iconos de SweetAlert
//   confirmButtonText?: string;
//   confirmButtonColor?: string; // Opcional
//   cancelButtonColor?: string; // Opcional
// }

// export const showAlert = async (
//   options: AlertOptions
// ): Promise<SweetAlertResult> => {
//   const {
//     title = "Alerta",
//     text = "Esta acción no se puede deshacer",
//     icon = "warning",
//     confirmButtonText = "Aceptar",
//     confirmButtonColor = "#3085d6",
//     cancelButtonColor = "#d33",
//   } = options;

//   return await Swal.fire({
//     title,
//     text,
//     icon,
//     showCancelButton: true,
//     confirmButtonColor,
//     cancelButtonColor,
//     confirmButtonText,
//   });
// };
