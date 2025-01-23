"use client";

import React, { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";

import {
  BloodType,
  createMedicalHistorySchema,
  CreateMedicalHistoryType,
} from "@/lib/zod";

import Button from "../button/Button";

import { createMedicalHistory } from "@/actions/medical-history-action";

export const CreateMedicalHistoryForm = ({
  profileId,
}: {
  profileId: string;
}) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const form = useForm<CreateMedicalHistoryType>({
    resolver: zodResolver(createMedicalHistorySchema),
    defaultValues: {
      allergies: undefined,
      bloodType: undefined,
      medicalConditions: undefined,
      surgeries: undefined,
      // profileId: undefined,
    },
  });

  async function onSubmit(values: CreateMedicalHistoryType) {
    setIsPending(true);
    setError(null);

    const response = await createMedicalHistory({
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
        Crear Historia Clínica Básica
      </h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <div>
          <label className="mt-3 block text-sm font-medium">Alergias</label>
          <input
            type="text"
            placeholder="Juan Perez"
            {...form.register("allergies")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.allergies && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.allergies?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Cirugías</label>
          <textarea
            placeholder="apendicectomía"
            {...form.register("surgeries")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            rows={4} // Puedes ajustar el número de filas según sea necesario
          ></textarea>
          {form.formState.errors.surgeries && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.surgeries?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Patologías</label>
          <textarea
            placeholder="arritmias"
            {...form.register("medicalConditions")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            rows={4} // Puedes ajustar el número de filas según sea necesario
          ></textarea>
          {form.formState.errors.medicalConditions && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.medicalConditions?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">
            Grupo sanguineo
          </label>

          <select
            {...form.register("bloodType")}
            className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione grupo sanguineo</option>
            {/* Asegúrate de agregar las opciones correspondientes a BloodType */}
            {/* Ejemplo: */}
            <option value={BloodType.A_Positivo}>A_Positivo</option>
            <option value={BloodType.A_Negativo}>A_Negativo</option>
            <option value={BloodType.B_Positivo}>B_Positivo</option>
            <option value={BloodType.B_Negativo}>B_Negativo</option>
            <option value={BloodType.AB_Positivo}>AB_Positivo</option>
            <option value={BloodType.AB_Negativo}>AB_Negativo</option>
            <option value={BloodType.O_Positivo}>O_Positivo</option>
            <option value={BloodType.O_Negativo}>O_Negativo</option>
          </select>
          {form.formState.errors.bloodType && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.bloodType?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">
            Palabra secreta
          </label>
          <input
            type="password"
            placeholder="********"
            {...form.register("secretWord")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.secretWord && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.secretWord?.message}
            </p>
          )}
        </div>

        <div className="hidden">
          <label className="mt-3 block text-sm font-medium"></label>
          <input
            type="string"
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

        <Button
          type="submit"
          title={isPending ? "Creando..." : "Crear"}
          variant="primary"
          size="full"
          disabled={isPending}
        />
      </form>
    </div>
  );
};
