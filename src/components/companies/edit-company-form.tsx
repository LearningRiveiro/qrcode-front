"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
// Asegúrate de importar el esquema correcto
// Importa la acción adecuada para crear el perfil
import Button from "../button/Button";
import { updateCompanySchema, UpdateCompanyType } from "@/lib/zod";
import Image from "next/image";
import { updateCompany } from "@/actions/companies-action";

export const EditCompanyForm = ({
  company,
}: {
  company: UpdateCompanyType;
}) => {
  console.log(company);
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    company.logoUrl || null
  );

  const form = useForm<UpdateCompanyType>({
    resolver: zodResolver(updateCompanySchema),
    defaultValues: {
      id: company.id,
      name: company.name,
      address: company.address,
      phone: company.phone,
      email: company.email,
      contacts: company.contacts,
      logoUrl: company.logoUrl,
      file: null,
    },
  });

  const onSubmit = async (values: UpdateCompanyType) => {
    setIsPending(true);
    setError(null);

    const formData = new FormData();

    formData.append("name", values.name || "");
    formData.append("address", values.address || "");
    formData.append("phone", values.phone || "");
    formData.append("email", values.email || "");
    formData.append("contacts", values.contacts || "");
    if (values.file) {
      formData.append("file", values.file as File);
    }

    for (const pair of formData.entries()) {
      console.log(`${pair[0]}:`, pair[1]);
    }

    const response = await updateCompany(formData, company.id);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Institución actualizada exitosamente");
      setIsPending(false);
      // Redirigir o realizar otra acción después de crear el perfil
      setTimeout(() => {
        router.replace(`/admin/companies`); // Cambia la ruta según sea necesario
      }, 3000);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px]  md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Actualizar Institución
      </h1>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <div className="">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...form.register("name")}
              className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
            />
            {form.formState.errors.name && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.name?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Dirección</label>
            <input
              type="text"
              placeholder="Av.Libertador 100"
              {...form.register("address")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.address && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.address?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Teléfono</label>
            <input
              type="text"
              placeholder="11-x-666-6666"
              {...form.register("phone")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.phone && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.phone?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Email</label>
            <input
              type="text"
              placeholder="ejemplo@ejemplo.com"
              {...form.register("email")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.email && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.email?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Contactos</label>
            <input
              type="text"
              placeholder="Ingresar contactos separados por comas"
              {...form.register("contacts")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.contacts && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.contacts?.message}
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
                  form.setValue("file", file); // Guarda el file en el formulario
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl); // Muestra la preview
                }
              }}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {previewUrl && (
              <Image
                width={200}
                height={64}
                src={previewUrl}
                alt="Vista previa de la imagen"
                className="mt-3 w-[200px] h-[64px] bg-white "
              />
            )}
            {form.formState.errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.file.message as string}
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

      {/* Enlace a otra página si es necesario */}
      {/* Por ejemplo, si deseas permitir que los usuarios regresen al inicio o a otra sección */}
      {/* 
      <div className="text-center text-sm mt-3 text-slate-
       500">
        <Link className="hover:text-slate-
       200" href={"/some-other-page"}>
           Regresar
         </Link> 
       </div> 
       */}
    </div>
  );
};
