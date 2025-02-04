"use client";

import React, { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";

import Button from "../button/Button";
import {
  Country,
  updateEmergencyContactSchema,
  UpdateEmergencyContactType,
} from "@/lib/zod";
import { updateEmergencyContact } from "@/actions/emergency-contact-action";

export interface EditEmergencyContactProps {
  countries: Country[];
  contact: UpdateEmergencyContactType;
}

export const EditEmergencyContactForm: React.FC<EditEmergencyContactProps> = ({
  contact,
  countries,
}) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const form = useForm<UpdateEmergencyContactType>({
    resolver: zodResolver(updateEmergencyContactSchema),
    defaultValues: {
      id: contact.id,
      contactName: contact.contactName,
      relationship: contact.relationship,
      areaCode: contact.areaCode,
      phoneNumber: contact.phoneNumber,
      primary: contact.primary,
      profileId: contact.profileId,
    },
  });

  async function onSubmit(values: UpdateEmergencyContactType) {
    setIsPending(true);
    setError(null);

    const response = await updateEmergencyContact({
      ...values,
    });

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Se ha actualizado exitosamente");

      setTimeout(() => {
        setIsPending(false);
        router.push(`/profile/${contact.profileId}`);
      }, 2000);
    }
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Actualizar Contacto de Emergencia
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
            placeholder="cardiologo"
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
          <label className="mt-3 block text-sm font-medium"></label>
          <input
            type="string"
            placeholder="1"
            value={contact.profileId}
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

        <div className="flex justify-between items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="md"
            onClick={() => router.push(`/profile/${contact.profileId}`)}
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
