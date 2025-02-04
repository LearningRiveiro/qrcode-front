"use client";

import React, { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";

import {
  Country,
  createEmergencyContactSchema,
  CreateEmergencyContactType,
} from "@/lib/zod";

import Button from "../button/Button";
import { createEmergencyContact } from "@/actions/emergency-contact-action";

export interface CreateEmergencyContactProps {
  profileId: string;
  countries: Country[];
}

export const CreateEmergencyContactForm: React.FC<
  CreateEmergencyContactProps
> = ({ profileId, countries }) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const form = useForm<CreateEmergencyContactType>({
    resolver: zodResolver(createEmergencyContactSchema),
    defaultValues: {
      contactName: undefined,
      relationship: undefined,
      phoneNumber: undefined,
      primary: false,
      areaCode: undefined,
      // profileId: undefined,
    },
  });

  async function onSubmit(values: CreateEmergencyContactType) {
    setIsPending(true);
    setError(null);

    const response = await createEmergencyContact({
      ...values,
      profileId: profileId,
    });

    if (response.error) {
      setError(response.error);
      setTimeout(() => {
        setIsPending(false);
        router.push(`/profile/${profileId}`);
      }, 2000);
    } else {
      setMessage("Se ha registrado exitosamente");

      setTimeout(() => {
        setIsPending(false);
        router.push(`/profile/${profileId}`);
      }, 2000);
    }
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Crear contacto de emergencia
      </h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <div>
          <label className="mt-3 block text-sm font-medium">Nombre</label>
          <input
            type="text"
            placeholder="Juan Perez"
            {...form.register("contactName")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.contactName && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.contactName?.message}
            </p>
          )}
        </div>
        <div>
          <label className="mt-3 block text-sm font-medium">Relación</label>
          <input
            type="text"
            placeholder="hijo"
            {...form.register("relationship")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.relationship && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.relationship?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Código País</label>

          <select
            {...form.register("areaCode")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione País</option>
            {countries &&
              countries.map((country: Country) => (
                <option key={country.id} value={country.phoneCode}>
                  {country.name}
                </option>
              ))}
          </select>
          {form.formState.errors.areaCode && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.areaCode?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Teléfono</label>
          <input
            type="text"
            placeholder="1146983252"
            {...form.register("phoneNumber")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.phoneNumber && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.phoneNumber?.message}
            </p>
          )}
        </div>

        <div className="flex items-center space-x-2 mt-3">
          <input
            type="checkbox"
            {...form.register("primary")}
            className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <label className="text-sm font-medium text-gray-200">
            Marcar para que sea el contacto prioritario
          </label>

          {form.formState.errors.primary && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.primary?.message}
            </p>
          )}
        </div>

        <div className="hidden">
          <label className="mt-3 block text-sm font-medium">Prioridad</label>
          <input
            type="string"
            min={1}
            max={3}
            placeholder="1"
            value={profileId}
            {...form.register("profileId")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.profileId && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.profileId?.message}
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

        <div className="flex justify-center items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="full"
            onClick={() => router.push(`/profile/${profileId}`)}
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
    </div>
  );
};
