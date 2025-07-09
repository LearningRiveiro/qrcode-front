// SIN "use client"

import { findProfileById } from "@/actions/profile-action";
import { redirect } from "next/navigation";

const RenewSuscription = async ({
  searchParams,
}: {
  searchParams: { [key: string]: string };
}) => {
  const { id } = await searchParams;

  if (!id) {
    redirect("/"); // o mostrar error
  }

  const profile = await findProfileById(id);

  return (
    <div
      className="
     flex flex-col w-full h-full justify-start items-center p-4 bg-gray-800 "
    >
      <h1 className="text-3xl font-bold">Renovar Suscripción</h1>
      <div className="mt-5">
        <p>{`Perfil: ${profile.id}`}</p>
        Renovar Suscripción
        <pre>{JSON.stringify(profile.qrcode.suscription, null, 2)}</pre>
      </div>
    </div>
  );
};

export default RenewSuscription;
