"use client";

import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { createQrCodeSchema, Plan } from "@/lib/zod";
// import { customAlphabet } from "nanoid";
// import { generateCode } from "@/actions/qrCode-actions";

import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { Company, generateCode } from "@/actions/qrcode-actions";

export const QrCodeForm = ({
  companies,
  plans,
  defaultPlan,
}: {
  companies: Company[];
  plans: Plan[];
  defaultPlan: Plan;
}) => {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const form = useForm<z.infer<typeof createQrCodeSchema>>({
    resolver: zodResolver(createQrCodeSchema),
    defaultValues: {
      quantity: 1,
      type: "fisico",
      concept: "",
      companyId: null,
      planId: defaultPlan?.id,
    },
  });

  async function onSubmit(values: z.infer<typeof createQrCodeSchema>) {
    // const nanoid = customAlphabet("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ", 10);
    // const codigo = nanoid().toUpperCase();

    console.log(values);
    let isVirtual = false;
    if (values.type === "virtual") {
      isVirtual = true;
    }

    setMessage(null);
    //const grupo = new Date().getTime().toString();
    setIsLoading(true);
    setError(null);

    const companyId =
      values.companyId && values.companyId !== "" ? values.companyId : null;

    const savedCodes = await generateCode(
      values.quantity,
      isVirtual,
      values.concept?.toUpperCase() || "",
      values.planId,
      companyId
    );

    if (savedCodes.ok) {
      form.reset();
      setIsLoading(false);
      setMessage("Codigos generados exitosamente");
      setTimeout(() => router.replace("/admin/qrcode"), 2000);
    } else {
      console.log(savedCodes.error);
      setError(savedCodes.error);
      setIsLoading(false);
    }

    // console.log({
    //   quantity: values.quantity,
    //   isVirtual,
    //   concept: values.concept?.toUpperCase() || "",
    //   companyId: values.companyId,
    //   planId: values.planId,
    // });
    // setIsLoading(false);
  }

  return (
    <div className=" w-screen  border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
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

        <div>
          <label className="mt-3 block text-sm font-medium">Género</label>
          <select
            {...form.register("type")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione un tipo</option>
            <option value="fisico">Físico</option>
            <option value="virtual">Virtual</option>
          </select>
          {form.formState.errors.type && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.type?.message}
            </p>
          )}
        </div>

        <div className="mt-2">
          <label className="block text-sm font-medium">Concepto</label>
          <input
            type="text"
            placeholder="Nombre de institución"
            {...form.register("concept")}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.concept && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.concept.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Institución</label>
          <select
            {...form.register("companyId")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione una Compañia</option>
            {/* Asegúrate de agregar las opciones correspondientes a DocumentType */}
            {/* Ejemplo: */}
            {companies.map((company: Company) => (
              <option key={company.id} value={company.id}>
                {company.name}
              </option>
            ))}
          </select>
          {form.formState.errors.companyId && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.companyId?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Plan</label>
          <select
            {...form.register("planId")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            {/* Asegúrate de agregar las opciones correspondientes a DocumentType */}
            {/* Ejemplo: */}
            {plans.map((plan: Plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.type}
              </option>
            ))}
          </select>
          {form.formState.errors.planId && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.planId?.message}
            </p>
          )}
        </div>

        {error && (
          <p className="text-center p-2 mt-5 rounded border border-red-600 text-red-600">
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
