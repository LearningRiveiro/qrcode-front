// SIN "use client"
import { redirect } from "next/navigation";

const RenewSuscription = ({
  searchParams,
}: {
  searchParams: { [key: string]: string };
}) => {
  const suscriptionId = searchParams.suscription;

  if (!suscriptionId) {
    redirect("/"); // o mostrar error
  }

  return (
    <div>
      Renovar Suscripción
      <p>ID de suscripción: {suscriptionId}</p>
    </div>
  );
};

export default RenewSuscription;
