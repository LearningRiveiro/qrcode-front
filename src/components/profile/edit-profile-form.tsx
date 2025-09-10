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

  console.log(profile);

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
      id: profile.id,
      firstName: profile.firstName ?? "",
      lastName: profile.lastName ?? "",
      dateOfBirth: profile.dateOfBirth ?? "",
      gender: profile.gender ?? "",
      documentType: profile.documentType ?? "",
      documentNumber: profile.documentNumber ?? "",
      insuranceProvider: profile.insuranceProvider ?? "",
      insuranceNumber: profile.insuranceNumber ?? "",
      password: "",
      file: null,
    },
  });

  const onSubmit = async (values: UpdateProfileType) => {
    setIsPending(true);
    setError(null);
    setMessage(null);

    try {
      // Convertir fecha solo si existe
      if (values.dateOfBirth) {
        values.dateOfBirth = await convertToISO(values.dateOfBirth);
      }

      const formData = new FormData();

      // Campos obligatorios
      formData.append("firstName", values.firstName || "");
      formData.append("lastName", values.lastName || "");
      formData.append("documentType", values.documentType || "");
      formData.append("documentNumber", values.documentNumber || "");
      formData.append("gender", values.gender || "");

      // Campos opcionales - solo enviar si tienen valor
      if (values.dateOfBirth) {
        formData.append("dateOfBirth", values.dateOfBirth);
      }

      if (values.insuranceProvider && values.insuranceProvider.trim()) {
        formData.append("insuranceProvider", values.insuranceProvider.trim());
      }

      if (values.insuranceNumber && values.insuranceNumber.trim()) {
        formData.append("insuranceNumber", values.insuranceNumber.trim());
      }

      // Password - solo enviar si se proporcionó una nueva
      if (values.password && values.password.trim()) {
        formData.append("password", values.password.trim());
      }

      // Archivo - solo si se seleccionó uno nuevo
      if (values.file) {
        formData.append("file", values.file as File);
      }

      // Debug (remover en producción)
      console.log("FormData contents:");
      formData.forEach((value, key) => {
        console.log(key, value);
      });

      const response = await updateProfile(formData, profile.id);

      if (response.error) {
        setError(response.error);
      } else {
        console.log("Profile updated:", response);
        setMessage("Perfil actualizado exitosamente");

        // Redirigir después de un breve delay
        setTimeout(() => {
          router.replace(`/profile/${response.profile?.id || profile.id}`);
        }, 2000);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setError("Error inesperado al actualizar el perfil");
    } finally {
      setIsPending(false);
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
                  form.setValue("file", file);
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl);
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
    </div>
  );
};
