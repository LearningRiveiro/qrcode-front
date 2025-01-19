
export const getUser = async () => {

    const id=localStorage.getItem("userId");
  const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

  const response = await fetch(`${BACK_URL}/user/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (data.error) {
    return {
      error: data.message,
    };
  }

  return {
    success: true,
