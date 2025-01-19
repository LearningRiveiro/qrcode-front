export const resetPasswordAction = async (
  resetToken: string | undefined,
  password: string | undefined
) => {
  console.log(resetToken, password);

  const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

  const response = await fetch(`${BACK_URL}/auth/reset-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ resetToken, newPassword: password }),
  });

  const data = await response.json();

  if (data.error) {
    return {
      error: data.message,
    };
  }

  return {
    success: true,
    data,
  };
};
