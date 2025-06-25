"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
// Asegúrate de importar el esquema correcto
// Importa la acción adecuada para crear el perfil
import Button from "../button/Button";
import { updateProfile } from "@/actions/profile-action";
import {
  DocumentType,
  Gender,
  updateProfileSchema,
  UpdateProfileType,
} from "@/lib/zod";
import { convertToISO } from "@/lib/helpers";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

export const EditProfileForm = ({
  profile,
}: {
  profile: UpdateProfileType;
}) => {
  const router = useRouter();

  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    profile.image || null
  );

  const form = useForm<UpdateProfileType>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      // id: profile.id,
      // firstName: profile.firstName,
      // lastName: profile.lastName,
      // dateOfBirth: profile.dateOfBirth,
      // gender: profile.gender,
      // documentType: profile.documentType,
      // documentNumber: profile.documentNumber,
      // insuranceProvider: profile.insuranceProvider,
      // insuranceNumber: profile.insuranceNumber,
      // // code: profile.code,
      // password: undefined,

      id: profile.id,
      firstName: profile.firstName ?? "",
      lastName: profile.lastName ?? "",
      dateOfBirth: profile.dateOfBirth ?? "",
      gender: profile.gender ?? "",
      documentType: profile.documentType ?? "",
      documentNumber: profile.documentNumber ?? "",
      insuranceProvider: profile.insuranceProvider ?? "",
      insuranceNumber: profile.insuranceNumber ?? "",
      password: "", // Ahora es un string vacío en lugar de undefinedar de undefined
      file: null,
    },
  });

  const onSubmit = async (values: UpdateProfileType) => {
    setIsPending(true);
    setError(null);

    values.dateOfBirth = await convertToISO(values.dateOfBirth!);
    if (!values.password) {
      delete values.password; // Remove password if not provided
    }

    const formData = new FormData();
    formData.append("id", values.id.trim());

    formData.append("firstName", values.firstName || "");
    formData.append("lastName", values.lastName || "");
    formData.append("dateOfBirth", values.dateOfBirth || "");
    formData.append("gender", values.gender || "");
    formData.append("documentType", values.documentType || "");
    formData.append("documentNumber", values.documentNumber || "");
    formData.append("insuranceProvider", values.insuranceProvider || "");
    formData.append("insuranceNumber", values.insuranceNumber || "");
    formData.append("code", values.code || profile.code || "");
    if (values.password) {
      formData.append("password", values.password);
    }
    if (values.file) {
      formData.append("file", values.file as File);
    }

    // for (const pair of formData.entries()) {
    //   console.log(`${pair[0]}:`, pair[1]);
    // }

    const response = await updateProfile(formData, profile.id);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Perfil actualizado exitosamente");
      setIsPending(false);
      // Redirigir o realizar otra acción después de crear el perfil
      setTimeout(() => {
        router.replace(`/profile/${response.id}`); // Cambia la ruta según sea necesario
      }, 3000);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px]  md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Actualizar Perfil</h1>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <input type="text" {...form.register("id")} hidden />
        <div className="grid grid-cols-1  gap-5 md:grid-cols-2 ">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...form.register("firstName")}
              className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
            />
            {form.formState.errors.firstName && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.firstName?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Apellido</label>
            <input
              type="text"
              placeholder="Pérez"
              {...form.register("lastName")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.lastName && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.lastName?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Fecha de Nacimiento
            </label>
            <input
              type="date"
              {...form.register("dateOfBirth")}
              className="mt-1 bg-slate-200 text-black block w-full p-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
            {form.formState.errors.dateOfBirth && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.dateOfBirth?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Género</label>
            <select
              {...form.register("gender")}
              className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un género</option>
              <option value={Gender.FEMENINO}>Femenino</option>
              <option value={Gender.MASCULINO}>Masculino</option>
              <option value={Gender.OTRO}>Otro</option>
            </select>
            {form.formState.errors.gender && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.gender?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Tipo de Documento
            </label>
            <select
              {...form.register("documentType")}
              className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un tipo de documento</option>
              {/* Asegúrate de agregar las opciones correspondientes a DocumentType */}
              {/* Ejemplo: */}
              <option value={DocumentType.DNI}>DNI</option>
              <option value={DocumentType.CI}>Cédula de identidad</option>
              <option value={DocumentType.PASSPORT}>Pasaporte</option>
              <option value={DocumentType.LC}>Libreta Cívica</option>
              <option value={DocumentType.LE}>Libreta de Enrolamiento</option>
            </select>
            {form.formState.errors.documentType && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.documentType?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Número de Documento
            </label>
            <input
              type="text"
              placeholder="12345678"
              {...form.register("documentNumber")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.documentNumber && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.documentNumber?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Proveedor de Seguro (opcional)
            </label>
            <input
              type="text"
              placeholder="Nombre del proveedor"
              {...form.register("insuranceProvider")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Número de Seguro (opcional)
            </label>
            <input
              type="text"
              placeholder="Número de seguro"
              {...form.register("insuranceNumber")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div className="">
            <label className="mt-3 block text-sm font-medium">
              Password (se utiliza para proteger datos sensibles)
            </label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="*******"
                {...form.register("password")}
                className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute top-2 right-3  text-white hover:text-gray-500 focus:outline-none"
              >
                {show ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {form.formState.errors.password && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.password?.message}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Imagen de perfil (opcional)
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
                width={100}
                height={100}
                src={previewUrl}
                alt="Vista previa de la imagen"
                className="mt-3 w-32 h-32 object-cover rounded-full mx-auto"
                priority={true}
              />
            )}
            {form.formState.errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.file.message as string}
              </p>
            )}
          </div>
        </div>

        <div>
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
        </div>

        <div className="flex justify-around items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="md"
            onClick={() => router.push(`/profile`)}
          />
          <Button
            type="submit"
            title={isPending ? "Actualizando perfil..." : "Actualizar Perfil"}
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
