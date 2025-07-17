"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { updateCompanySchema, UpdateCompanyType } from "../../lib/zod";
import Image from "next/image";
import { updateCompany } from "../../actions/companies-action";
import { MdAddBox, MdDeleteForever } from "react-icons/md";

export const EditCompanyForm = ({
  company,
}: {
  company: UpdateCompanyType;
}) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    company.logoUrl || null
  );

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<UpdateCompanyType>({
    resolver: zodResolver(updateCompanySchema),
    defaultValues: {
      id: company.id,
      name: company.name,
      address: company.address,
      phone: company.phone,
      email: company.email,
      cuit: company.cuit,
      contacts: company.contacts || [],
      logoUrl: company.logoUrl,
      file: null,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  const onSubmit = async (values: UpdateCompanyType) => {
    // 1. Resetear estados y mostrar loading
    setIsPending(true);
    setError(null);
    setMessage(null);

    try {
      // 2. Preparar FormData
      const formData = createFormData(values);

      // console.log("formData contents:");
      // for (const pair of formData.entries()) {
      //   console.log(pair[0] + ": " + pair[1]);
      // }

      // 3. Enviar datos
      const response = await updateCompany(formData, company.id);

      // 4. Manejar errores de la API
      if (response && !response.success) {
        throw new Error("Error al actualizar la institución");
      }

      // 5. Éxito - mostrar mensaje y redirigir
      handleSuccess();
    } catch (err) {
      // 6. Manejar errores
      handleError(err);
    } finally {
      // 7. Restaurar estado de carga
      setIsPending(false);
    }
  };

  // Funciones auxiliares:
  const createFormData = (values: UpdateCompanyType): FormData => {
    const formData = new FormData();

    formData.append("name", values.name || "");
    formData.append("address", values.address || "");
    formData.append("phone", values.phone || "");
    formData.append("email", values.email || "");
    formData.append("contacts", JSON.stringify(values.contacts || []));
    formData.append("cuit", values.cuit || "");

    if (values.file) {
      formData.append("file", values.file as File);
    }

    return formData;
  };

  const handleSuccess = () => {
    setMessage("Institución actualizada exitosamente");
    setTimeout(() => {
      router.push("/admin/companies");
      router.refresh();
    }, 2000);
  };

  const handleError = (error: unknown) => {
    const errorMessage =
      error instanceof Error ? error.message : "Ocurrió un error desconocido";
    setError(errorMessage);
  };
  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Actualizar Institución
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...register("name")}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-600">
                {errors.name?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Dirección</label>
            <input
              type="text"
              placeholder="Av.Libertador 100"
              {...register("address")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.address && (
              <p className="mt-2 text-sm text-red-600">
                {errors.address?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Teléfono</label>
            <input
              type="text"
              placeholder="11-x-666-6666"
              {...register("phone")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.phone && (
              <p className="mt-2 text-sm text-red-600">
                {errors.phone?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Email</label>
            <input
              type="text"
              placeholder="11-x-666-6666"
              {...register("email")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">
                {errors.email?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Cuit</label>
            <input
              type="text"
              placeholder="11-x-666-6666"
              {...register("cuit")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.cuit && (
              <p className="mt-2 text-sm text-red-600">
                {errors.cuit?.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex justify-between items-end">
              <label className="mt-3 block text-sm font-medium h-7">
                Contactos
              </label>
              <button
                type="button"
                onClick={() => append({ name: "", email: "", phone: "" })}
              >
                <MdAddBox size={30} color="#1D4ED8" />
              </button>
            </div>
            {fields.map((field, i) => (
              <div key={field.id} className="flex gap-2 mt-2">
                <input
                  {...register(`contacts.${i}.name`)}
                  placeholder="Nombre"
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.email`)}
                  placeholder="Email"
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.phone`)}
                  placeholder="Teléfono"
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <button type="button" onClick={() => remove(i)}>
                  <MdDeleteForever size={30} color="red" />
                </button>
              </div>
            ))}
            {errors.contacts && (
              <p className="mt-2 text-sm text-red-600">
                {errors.contacts?.message}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Logo Institución (opcional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("file", file);
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl);
                }
              }}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {previewUrl && (
              <Image
                width={150}
                height={50}
                src={previewUrl}
                alt="Vista previa de la imagen"
                className="mt-3 w-[150px] h-[50px] object-fit bg-white "
              />
            )}
            {errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {errors.file.message as string}
              </p>
            )}
          </div>

          {error && (
            <p className="w mt-5 text-center p-2 rounded border border-red-600 text-red-600">
              {error}
            </p>
          )}
          {message && (
            <p className="mt-5 text-center p-2 rounded border border-green-600 text-green-600">
              {message}
            </p>
          )}
        </div>

        <div className="flex justify-around items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="md"
            onClick={() => router.push(`/admin/companies`)}
            disabled={isPending}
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
