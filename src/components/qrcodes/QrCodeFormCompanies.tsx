"use client";

import React, { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { createQrCodeSchema, Plan } from "@/lib/zod";

import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { Company } from "@/actions/qrcode-actions";
import { Product } from "@/lib/interfaces";
// import { Product } from "@/lib/interfaces";

export const QrCodeFormCompanies = ({
  companies,
}: {
  companies: Company[];
}) => {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [company, setComapny] = useState<Company | null>(null);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    // setValue,
    // getValues,
    //reset,
    formState: { errors },
  } = useForm<z.infer<typeof createQrCodeSchema>>({
    resolver: zodResolver(createQrCodeSchema),
    defaultValues: {
      quantity: 1,
      type: "virtual",
      concept: "",
      companyId: null,
      productId: null,
      planId: undefined,
    },
  });

  //const selectedType = watch("type");
  const selectedCompanyId = watch("companyId");

  // const filteredPlans = useMemo(() => {
  //   if (!selectedCompanyId || selectedCompanyId === "") {
  //     return plans.filter((plan) => !plan.companyId);
  //   }
  //   return plans.filter((plan) => plan.companyId === selectedCompanyId);
  // }, [selectedCompanyId, plans]);

  useEffect(() => {
    const selectedCompany = companies.find(
      (company) => company.id === selectedCompanyId
    );
    if (selectedCompany) {
      setComapny(selectedCompany);
    }
  }, [selectedCompanyId, companies]);

  console.log(company);

  async function onSubmit(values: z.infer<typeof createQrCodeSchema>) {
    let isVirtual = false;
    if (values.type === "virtual") {
      isVirtual = true;
    }

    setMessage(null);
    setIsLoading(true);
    setError(null);

    const companyId =
      values.companyId && values.companyId !== "" ? values.companyId : null;

    const productId =
      values.productId && values.productId !== "" ? values.productId : null;

    console.log({
      data: values,
      isVirtual,
      companyId,
      productId,
    });

    // const savedCodes = await generateCode(
    //   values.quantity,
    //   isVirtual,
    //   values.concept?.toUpperCase() || "",
    //   values.planId,
    //   companyId,
    //   productId
    // );

    // if (savedCodes.ok) {
    //   reset();
    //   setIsLoading(false);
    //   setMessage("Codigos generados exitosamente");
    //   setTimeout(() => router.replace("/admin/qrcode"), 2000);
    // } else {
    //   console.error(savedCodes.error);
    //   setError(savedCodes.error);
    //   setIsLoading(false);
    // }

    const result = {
      items: [{ quantity: values.quantity, productId: values.productId }],
      type: values.type,
      concept: values.concept,
      planId: values.planId,
      companyId: values.companyId,
      productId: values.productId,
    };

    console.log(JSON.stringify(result, null, 2));

    setIsLoading(false);
  }

  return (
    <div className=" w-screen  border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Generar Codigos</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="">
        <div>
          <label className="block text-sm font-medium">Cantidad</label>
          <input
            type="number"
            placeholder="Ingrese una cantidad"
            {...register("quantity")}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {errors.quantity && (
            <p className="mt-2 text-sm text-red-600">
              {errors.quantity.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Tipo</label>
          <select
            {...register("type")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione un tipo</option>
            <option value="fisico">Físico</option>
            <option value="virtual">Virtual</option>
          </select>
          {errors.type && (
            <p className="mt-2 text-sm text-red-600">{errors.type?.message}</p>
          )}
        </div>

        <div className="mt-2">
          <label className="block text-sm font-medium">Concepto</label>
          <input
            type="text"
            placeholder="Nombre de institución"
            {...register("concept")}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {errors.concept && (
            <p className="mt-2 text-sm text-red-600">
              {errors.concept.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Institución</label>
          <select
            {...register("companyId")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione una Compañia</option>

            {companies.map((company: Company) => (
              <option key={company.id} value={company.id}>
                {company.name}
              </option>
            ))}
          </select>
          {errors.companyId && (
            <p className="mt-2 text-sm text-red-600">
              {errors.companyId?.message}
            </p>
          )}
        </div>
        {/* {selectedType === "fisico" && ( */}
        <div>
          <label className="mt-3 block text-sm font-medium">Producto</label>
          <select
            {...register("productId")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione un Producto</option>

            {company?.products.map((product: Product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
          {errors.productId && (
            <p className="mt-2 text-sm text-red-600">
              {errors.productId?.message}
            </p>
          )}
        </div>
        {/* )} */}

        <div>
          <label className="mt-3 block text-sm font-medium">Plan</label>
          <select
            {...register("planId")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione un plan</option>
            {company?.plans.map((plan: Plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.type} {plan.company?.name}
              </option>
            ))}
          </select>
          {errors.planId && (
            <p className="mt-2 text-sm text-red-600">
              {errors.planId?.message}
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

        <div className="flex justify-evenly items-center mt-5 gap-5">
          <Button
            type="button"
            title="Cancelar"
            variant="secondary"
            size="full"
            onClick={() => router.push("/admin/qrcode")}
          />
          <Button
            type="submit"
            title={isLoading ? "Generando..." : "Generar"}
            variant="primary"
            size="full"
            disabled={isLoading}
          />
        </div>
      </form>
    </div>
  );
};
