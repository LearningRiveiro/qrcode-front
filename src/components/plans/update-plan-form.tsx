"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import Button from "../button/Button";
import { Company, updatePlanSchema, UpdatePlanType } from "@/lib/zod";
import { updatePlan } from "@/actions/plans-action";

type UpdatePlanFormProps = {
  companies: Company[];
  planId: string;
  plan?: {
    type?: string;
    price?: number;
    expires?: number;
    renewalByCompany?: boolean;
    companyId?: string;
  };
};

export const EditPlanForm = ({
  planId,
  plan,
  companies,
}: UpdatePlanFormProps) => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const form = useForm<UpdatePlanType>({
    resolver: zodResolver(updatePlanSchema),
    defaultValues: {
      type: plan?.type || "",
      price: plan?.price || undefined, // ✅ string
      expires: plan?.expires ?? undefined,
      companyId: plan?.companyId || null,
      renewalByCompany: plan?.renewalByCompany || false,
    },
  });

  const companyId = form.watch("companyId");

  const onSubmit = async (values: UpdatePlanType) => {
    setIsPending(true);
    setError(null);

    if (values.type) values.type = values.type.toUpperCase();
    // if (values.price) Number(values.price.toFixed(2));

    const response = await updatePlan(values, planId); // PATCH

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Plan actualizado exitosamente");
      setIsPending(false);
      setTimeout(() => {
        router.replace("/admin/plans");
      }, 2000);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Editar Plan</h1>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div>
          <label className="mt-3 block text-sm font-medium">Tipo</label>
          <input
            type="text"
            disabled
            placeholder="ANUAL"
            {...form.register("type")}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-slate-700 text-white sm:text-sm disabled:bg-gray-500"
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

        {companies.length > 1 && (
          <div>
            <label className="mt-3 block text-sm font-medium">Empresa</label>
            <select
              {...form.register("companyId")}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-slate-700 text-white sm:text-sm"
            >
              <option value="">Seleccione una empresa</option>
              {companies &&
                companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
            </select>
            {form.formState.errors.companyId && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.companyId.message}
              </p>
            )}
          </div>
        )}

        {companyId && (
          <div className="mt-4">
            <div className="flex items-center gap-3">
              <input
                id="renewalByCompany"
                type="checkbox"
                {...form.register("renewalByCompany")}
                className="h-4 w-4 rounded border-gray-300 bg-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="renewalByCompany"
                className="text-sm font-medium text-gray-300"
              >
                ¿La renovación la gestiona la empresa?
              </label>
            </div>
            {form.formState.errors.renewalByCompany && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.renewalByCompany.message}
              </p>
            )}
          </div>
        )}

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
            title={isPending ? "Actualizando..." : "Actualizar"}
            variant="primary"
            size="md"
            disabled={isPending}
          />
        </div>
      </form>
    </div>
  );
};
