"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { createProfile } from "@/actions/profile-action";
import {
  createProfileSchema,
  CreateProfileType,
  DocumentType,
  Gender,
} from "@/lib/zod";
import { convertToISO } from "@/lib/helpers";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

export const CreateProfileForm = () => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  const form = useForm<CreateProfileType>({
    resolver: zodResolver(createProfileSchema),
    defaultValues: {
      firstName: undefined,
      lastName: undefined,
      dateOfBirth: undefined,
      gender: undefined,
      documentType: undefined,
      documentNumber: undefined,
      insuranceProvider: "",
      insuranceNumber: "",
      code: undefined,
      password: undefined,
      file: undefined,
    },
  });

  const onSubmit = async (values: CreateProfileType) => {
    setIsPending(true);
    setError(null);

    values.dateOfBirth = await convertToISO(values.dateOfBirth);
    const formData = new FormData();
    if (values.file) {
      formData.append("file", values.file as File);
    }

    formData.append("firstName", values.firstName);
    formData.append("lastName", values.lastName);
    formData.append("dateOfBirth", values.dateOfBirth);
    formData.append("gender", values.gender);
    formData.append("documentType", values.documentType);
    formData.append("documentNumber", values.documentNumber);
    formData.append("insuranceProvider", values.insuranceProvider || "");
    formData.append("insuranceNumber", values.insuranceNumber || "");
    formData.append("code", values.code);
    formData.append("password", values.password);

    const response = await createProfile(formData);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Perfil creado exitosamente");
      setIsPending(false);
      setTimeout(() => {
        router.replace("/profile");
      }, 3000);
    }
  };

  // Estilos uniformes para inputs y selects
  const inputStyle = "mt-1 block w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm focus:ring-primary-blue focus:border-primary-blue sm:text-sm bg-card-bg text-foreground placeholder-gray-500";
  const selectStyle = "mt-1 block w-full p-3 border border-gray-300 dark:border-gray-700 bg-card-bg text-foreground rounded-lg shadow-sm focus:ring-primary-blue focus:border-primary-blue sm:text-sm";

  return (
    // Contenedor principal usa card-bg
    <div className="w-full lg:border border-gray-300 dark:border-gray-700 shadow-2xl rounded-xl p-6 sm:max-w-[400px] lg:max-w-[800px] mx-auto bg-card-bg text-foreground my-8">
      <h1 className="text-2xl font-bold text-center mb-5 text-primary-blue dark:text-sky-400">Crear Perfil</h1>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 ">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...form.register("firstName")}
              className={inputStyle}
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
              className={inputStyle}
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
              // Asegurar que el input[type="date"] también use card-bg y foreground
              className={inputStyle}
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
              className={selectStyle}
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
              className={selectStyle}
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
              className={inputStyle}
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
              className={inputStyle}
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
              className={inputStyle}
            />
          </div>
          <div>
            <label className="mt-3 block text-sm font-medium">
              Código (QR)
            </label>
            <input
              type="text"
              placeholder="Código único"
              {...form.register("code")}
              className={inputStyle}
            />
            {form.formState.errors.code && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.code?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Password (se utiliza para proteger datos sensibles)
            </label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="*******"
                {...form.register("password")}
                className={inputStyle}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                // Usar colores temáticos para el icono de contraseña
                className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-500 dark:text-gray-400 hover:text-primary-blue focus:outline-none"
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
          <div className="lg:col-span-2">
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
              className={inputStyle}
            />
            {previewUrl && (
              <Image
                width={100}
                height={100}
                src={previewUrl}
                alt="Vista previa de la imagen"
                className="mt-3 w-32 h-32 object-cover rounded-full mx-auto border-4 border-primary-blue dark:border-sky-400 shadow-md"
              />
            )}
            {form.formState.errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.file.message as string}
              </p>
            )}
          </div>
          <div className="flex justify-around items-center gap-5 mt-5 lg:col-span-2">
            <Button
              title="Cancelar"
              variant="secondary"
              size="md"
              onClick={() => router.push()}
              className="w-full"
            />
            <Button
              type="submit"
              title={isPending ? "Creando perfil..." : "Crear Perfil"}
              variant="primary"
              size="md"
              disabled={isPending}
              className="w-full"
            />
          </div>
        </div>
      </form>

      <div className="w-full">
        {error && (
          <p className=" mt-5 text-center p-2 rounded border border-red-600 text-red-600 bg-red-100 dark:bg-red-900/50">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-5 text-center p-2 rounded border border-accent-green text-accent-green bg-green-100 dark:bg-green-900/50">
            {message}
          </p>
        )}
      </div>
    </div>
  );
};
