"use client";

import React, { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";

import Button from "../button/Button";
import { updateMedicationSchema, UpdateMedicationType } from "@/lib/zod";
import { updateMedication } from "@/actions/medication-actions";
import { capitalizeFirstLetter } from "../../lib/utils";

export const EditMedicationForm = ({
  medication,
}: {
  medication: UpdateMedicationType;
}) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const form = useForm<UpdateMedicationType>({
    resolver: zodResolver(updateMedicationSchema),
    defaultValues: {
      id: medication.id,
      medicationName: capitalizeFirstLetter(medication.medicationName),
      dosage: medication.dosage,
      frequency: medication.frequency,
    },
  });

  async function onSubmit(values: UpdateMedicationType) {
    setIsPending(true);
    setError(null);

    const response = await updateMedication({
      ...values,
    });

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Se ha actualizado exitosamente");

      setTimeout(() => {
        setIsPending(false);
        router.push(`/profile/${medication.profileId}`);
      }, 2000);
    }
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Actualizar Medicación
      </h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <div>
          <label className="mt-3 block text-sm font-medium">Nombre</label>
          <input
            type="text"
            placeholder="Juan Perez"
            {...form.register("medicationName")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.medicationName && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.medicationName?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Dosis</label>
          <input
            type="text"
            placeholder="cardiologo"
            {...form.register("dosage")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.dosage && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.dosage?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Frecuencia</label>
          <input
            type="text"
            placeholder="1146983252"
            {...form.register("frequency")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.frequency && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.frequency?.message}
            </p>
          )}
        </div>

        <div className="hidden">
          <label className="mt-3 block text-sm font-medium"></label>
          <input
            type="string"
            placeholder="1"
            value={medication.profileId}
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
            onClick={() => router.push(`/profile/${medication.profileId}`)}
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
