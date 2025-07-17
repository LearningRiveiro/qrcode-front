"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
// Asegúrate de importar el esquema correcto
// Importa la acción adecuada para crear el perfil
import Button from "../button/Button";
import { createCompanySchema, CreateCompanyType } from "@/lib/zod";
import Image from "next/image";
import { createCompany } from "@/actions/companies-action";

import { MdAddBox, MdDeleteForever } from "react-icons/md";

export const CreateCompanyForm = () => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<CreateCompanyType>({
    resolver: zodResolver(createCompanySchema),
    defaultValues: {
      name: undefined,
      address: undefined,
      phone: undefined,
      email: undefined,
      cuit: undefined,
      contacts: [{ name: "", email: "", phone: "" }],
      file: undefined,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  const onSubmit = async (values: CreateCompanyType) => {
    setIsPending(true);
    setError(null);

    const formData = new FormData();
    if (values.file) {
      formData.append("file", values.file as File);
    }

    formData.append("name", values.name);
    formData.append("address", values.address);
    formData.append("phone", values.phone);
    formData.append("email", values.email);
    formData.append("cuit", values.cuit);
    formData.append(
      "contacts",
      values.contacts ? JSON.stringify(values.contacts) : ""
    );

    // for (const pair of formData.entries()) {
    //   console.log(`${pair[0]}:`, pair[1]);
    // }

    const response = await createCompany(formData);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Institución creada exitosamente");
      setIsPending(false);
      // Redirigir o realizar otra acción después de crear el perfil
      setTimeout(() => {
        router.refresh();
        router.replace("/admin/companies"); // Cambia la ruta según sea necesario
      }, 2000);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px]  md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Crear Institución</h1>
      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...register("name")}
              className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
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
              placeholder="ejemplo@ejemplo.com"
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
              placeholder="27123456789"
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
                  className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.email`)}
                  placeholder="Email"
                  className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.phone`)}
                  placeholder="Teléfono"
                  className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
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
                  setValue("file", file); // Guarda el file en el formulario
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl); // Muestra la preview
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
                className="mt-3 w-[150px] h-[50px] object-fit  mx-left bg-white"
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

        <div className="flex justify-evenly items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="full"
            onClick={() => router.push(`/admin/companies`)}
          />
          <Button
            type="submit"
            title={isPending ? "Creando..." : "Crear"}
            variant="primary"
            size="full"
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
