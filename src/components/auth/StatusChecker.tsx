"use client";

import { useEffect, useState } from "react";

export default function StatusChecker() {
  const [error, setError] = useState(false);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACK_URL}/status`, {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) throw new Error("Fallo en backend");
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        setError(true);
      }
    };

    checkBackend();
  }, []);

  if (error) {
    return (
      <div className="bg-red-600 text-white p-4 text-center">
        ❌ Error de conexión con el servidor. Intenta más tarde.
      </div>
    );
  }

  return null; // o cualquier UI normal
}
