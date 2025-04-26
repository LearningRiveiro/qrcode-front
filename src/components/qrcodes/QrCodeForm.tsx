"use client";

import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { createQrCodeSchema } from "@/lib/zod";
// import { customAlphabet } from "nanoid";
// import { generateCode } from "@/actions/qrCode-actions";

import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { generateCode } from "@/actions/qrcode-actions";

export const QrCodeForm = () => {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const form = useForm<z.infer<typeof createQrCodeSchema>>({
    resolver: zodResolver(createQrCodeSchema),
    defaultValues: {
      quantity: 1,
    },
  });

  async function onSubmit(values: z.infer<typeof createQrCodeSchema>) {
    // const nanoid = customAlphabet("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ", 10);
    // const codigo = nanoid().toUpperCase();
    setMessage(null);
    //const grupo = new Date().getTime().toString();
    setIsLoading(true);
    setError(null);
    const savedCodes = await generateCode(values.quantity);

    if (savedCodes.ok) {
      form.reset();
      setIsLoading(false);
      setMessage("Codigos generados exitosamente");
      setTimeout(() => router.replace("/admin/qrcode/list"), 2000);
    }
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Generar Codigos</h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <div>
          <label className="block text-sm font-medium">Cantidad</label>
          <input
            type="number"
            placeholder="Ingrese una cantidad"
            {...form.register("quantity")}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.quantity && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.quantity.message}
            </p>
          )}
        </div>

        {error && (
          <p className="text-center p-2 rounded border border-red-600 text-red-600">
            {error}
          </p>
        )}

        {message && (
          <p className="text-center p-2 rounded border border-green-600 text-green-600 my-5">
            {message}
          </p>
        )}

        <Button
          type="submit"
          title={isLoading ? "Generando..." : "Generar"}
          variant="primary"
          size="full"
          disabled={isLoading}
        />
      </form>
    </div>
  );
};
