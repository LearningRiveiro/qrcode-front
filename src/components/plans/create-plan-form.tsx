"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import Button from "../button/Button";
import { createPlanSchema, CreatePlanType } from "@/lib/zod";
import { createPlan } from "@/actions/plans-action";

export const CreatePlanForm = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const form = useForm<CreatePlanType>({
    resolver: zodResolver(createPlanSchema),
    defaultValues: {
      type: "",
      price: undefined,
      expires: undefined,
    },
  });

  const onSubmit = async (values: CreatePlanType) => {
    setIsPending(true);
    setError(null);

    values.type = values.type.toUpperCase();

    const response = await createPlan(values);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Plan creado exitosamente");
      setIsPending(false);
      setTimeout(() => {
        router.replace("/admin/plans");
      }, 2000);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Crear Plan</h1>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div>
          <label className="mt-3 block text-sm font-medium">Tipo</label>
          <input
            type="text"
            placeholder="ANUAL"
            {...form.register("type")}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-slate-700 text-white sm:text-sm"
          />
          {form.formState.errors.type && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.type.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Precio</label>
          <input
            type="text"
            placeholder="10.50"
            {...form.register("price")}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-slate-700 text-white sm:text-sm"
          />
          {form.formState.errors.price && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.price.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">
            Expira (días)
          </label>
          <input
            type="number"
            placeholder="30"
            {...form.register("expires", { valueAsNumber: true })}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-slate-700 text-white sm:text-sm"
          />
          {form.formState.errors.expires && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.expires.message}
            </p>
          )}
        </div>

        {error && (
          <p className="mt-5 text-center p-2 rounded border border-red-600 text-red-600">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-5 text-center p-2 rounded border border-green-600 text-green-600">
            {message}
          </p>
        )}

        <div className="flex justify-around items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="md"
            onClick={() => router.push(`/admin/plans`)}
          />
          <Button
            type="submit"
            title={isPending ? "Creando..." : "Crear"}
            variant="primary"
            size="md"
            disabled={isPending}
          />
        </div>
      </form>
    </div>
  );
};
