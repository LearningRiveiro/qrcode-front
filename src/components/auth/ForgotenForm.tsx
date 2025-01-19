"use client";

import React, { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { redirect } from "next/navigation";
import { forgotenSchema, ForgotenType } from "@/lib/zod";
import Button from "../button/Button";
import { forgotenAction } from "@/actions/forgotem-actions";

export const ForgotenForm = () => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const form = useForm<ForgotenType>({
    resolver: zodResolver(forgotenSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotenType) {
    setError(null);
    setMessage(null);

    startTransition(async () => {
      const data = await forgotenAction(values);

      if (data?.error) {
        setError(data.error || "An unexpected error occurred.");
        form.reset();
      } else {
        setMessage("Se ha enviado un correo para restablecer tu contraseña");
        form.reset();
        setTimeout(() => {
          setMessage(null);
          redirect("/login");
        }, 3000);
      }
    });
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Recuperar Contraseña
      </h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="text"
            placeholder="user@gmail.com"
            {...form.register("email")}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.email && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        {error && (
          <p className="mt-5 text-center p-2 rounded border border-red-600 text-red-600">
            {error}
          </p>
        )}
        {message && (
          <p className=" mt-5 text-left p-2 rounded border border-green-600 text-green-600 font-bold">
            {message}
          </p>
        )}

        <Button
          type="submit"
          title={isPending ? "Enviando..." : "Enviar Correo"}
          variant="primary"
          size="full"
          disabled={isPending}
        />
      </form>
    </div>
  );
};
