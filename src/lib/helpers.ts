import { cookies } from "next/headers";

export const getCookie = async (name: string) => {
  const cookieStore = cookies();
  const data = (await cookieStore).get(name);

  return data?.value;
};
