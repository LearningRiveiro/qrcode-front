"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Button from "@/components/button/Button";

const VerifyAccountPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const token = searchParams.get("token");

  const onClick = async () => {
    if (!token) {
      setError("No se puede verificar la cuenta token invalido");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3001/api/auth/confirm?token=${encodeURIComponent(
          token
        )}`,
        {
          headers: {
            Accept: "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.error) {
        setError(data.message);
        return;
      }

      setMessage("La cuenta ha sido verificada");

      setTimeout(() => {
        router.replace("/login");
      }, 2000);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "ocurrio un error inesperado"
      );
      //router.push("/forgotten-password");
      router.refresh();
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      {/* <p className="mb-4">Verification token: {token || "No token found"}</p> */}
      <h1 className="text-2xl font-bold text-white text-center">
        Verifica tu Cuenta
      </h1>
      <p className="text-gray-300  text-center mt-4">
        Gracias por registrarte en HelpMe. Para completar tu registro, por favor
        verifica tu email haciendo click en el boton de abajo.
      </p>

      <Button
        title="Verificar cuenta"
        variant="primary"
        size="full"
        onClick={onClick}
      />
      {error && <p className="mt-4 text-center text-red-500">{error}</p>}
      {message && <p className="mt-4 text-center text-green-500">{message}</p>}
    </div>
  );
};

export default VerifyAccountPage;
