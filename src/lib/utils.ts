import moment from "moment";

export const capitalizeFirstLetter = (text: string) => {
  if (!text || typeof text !== "string") {
    return ""; // Return an empty string for invalid input
  }

  // Trim the string to remove leading/trailing whitespace
  const trimmedString = text.trim();

  // Capitalize the first letter and concatenate with the rest of the string
  return trimmedString.charAt(0).toUpperCase() + trimmedString.slice(1);
};

export const capitalizeFirstLetterOfEachWord = (text: string) => {
  if (!text || typeof text !== "string") {
    return ""; // Return an empty string for invalid input
  }

  return text
    .trim()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const normalizeToBoolean = (value: string) =>
  value.trim().toLowerCase() === "true";

export const elipsisString = (phrase: string, limit: number) => {
  if (phrase.length > limit) {
    return phrase.slice(0, limit) + "...";
  } else {
    return phrase;
  }
};

export const formatNumber = (number: number) => {
  const str = number.toString();
  let [integerPart, decimalPart] = str.split(".");

  integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  if (decimalPart) {
    decimalPart = "," + decimalPart;
  } else {
    decimalPart = ",00";
  }

  return integerPart + (decimalPart || "");
};

export const currencyFormat = (value: number) => {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export function formatCuit(cuit: string): string {
  const clean = cuit.replace(/\D/g, ""); // Elimina todo lo que no sea dígito

  if (clean.length !== 11) return cuit; // Si no tiene 11 dígitos, lo deja igual

  const tipo = clean.slice(0, 2); // primeros 2
  const dni = clean.slice(2, 10); // siguientes 8
  const verificador = clean.slice(10); // último

  return `${tipo}-${dni}-${verificador}`;
}

export function formatIsoToDDMMYYYY(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function isUUID(value: unknown): boolean {
  if (typeof value !== "string") return false;

  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  return uuidRegex.test(value);
}

export const formatDate = (endDate: string) => {
  return moment(endDate, "YYYY-MM-DD HH:mm:ss").format("DD/MM/YYYY");
};
