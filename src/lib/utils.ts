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
