"use client";

// import React, { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";

export interface ExtendedProfile {
  age: number;
  id: string;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: Date;
  documentType: string;
  documentNumber: string;
  insuranceProvider: string;
  insuranceNumber: string;
  medicalHistory: MedicalHistory;
  medications: Medication[];
  referenceDoctors: ReferenceDoctor[];
  qrcode: {
    code: string;
    isBlocked: boolean;
    suscription: {
      status: string;
    };
  };
}

export interface MedicalHistory {
  allergies: string;
  bloodType: string;
  surgeries: string;
  medicalConditions: string;
}

export interface Medication {
  id: string;
  medicationName: string;
  dosage: string;
  frequency: string;
}

export interface ReferenceDoctor {
  id: string;
  doctorName: string;
  specialty: string;
  phoneNumber: string;
}

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Button from "../button/Button";
//
import { extendedDataSchema, ExtendedDataType } from "@/lib/zod";
import { getExtendedProfileByCode } from "@/actions/profile-action";
import { useState } from "react";
import ProfileExtendedCard from "./ui/profile-extended-card";

export const TokenForm = ({ code }: { code: string }) => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [profile, setProfile] = useState<ExtendedProfile | null>(null);
  const [show, setShow] = useState(false);

  const form = useForm<ExtendedDataType>({
    resolver: zodResolver(extendedDataSchema),
    defaultValues: {
      password: undefined,
    },
  });

  async function onSubmit(values: ExtendedDataType) {
    setError(null);
    setIsPending(true);

    const response = await getExtendedProfileByCode(code, values.password);
    if (response.error) {
      setError(response.error);
      setIsPending(false);
    }

    setProfile(response.data);
    setIsPending(false);

    form.reset();
  }
  if (profile?.qrcode?.suscription?.status === "EXPIRED") {
    return (
      <div className="  flex flex-col justify-center items-center w-full h-full ">
        <h3 className="text-center text-3xl font-bold">
          Este perfil tiene la suscripción expirada
        </h3>
      </div>
    );
  }

  if (profile?.qrcode?.isBlocked) {
    return (
      <div className=" flex flex-col justify-center items-center w-full h-full ">
        <h3 className="text-center text-3xl font-bold">
          Este perfil está bloqueado por falta de pago
        </h3>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto bg-slate-800 text-white">
      {!profile ? (
        <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
          <form onSubmit={form.handleSubmit(onSubmit)} className="">
            <h1 className="text-2xl font-bold text-center mb-5">Token</h1>
            <div>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  placeholder="********"
                  {...form.register("password")}
                  className="mt-1 text-slate-600 mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute top-2 right-3  text-gray-800 hover:text-gray-500 focus:outline-none"
                >
                  {show ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {form.formState.errors.password && (
                <p className="mt-2 text-sm text-red-600">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              {error && (
                <p className="text-center p-2 rounded border border-red-600 text-red-600">
                  {error}
                </p>
              )}
            </div>

            <div className="flex justify-between items-center gap-5 mt-5">
              <Button
                type="button"
                title="Cancelar"
                variant="secondary"
                size="md"
                href={`/helpme/${code}`}
              />
              <Button
                type="submit"
                title="Enviar"
                variant="primary"
                size="md"
                disabled={isPending}
              />
            </div>
          </form>
        </div>
      ) : null}

      {profile && (
        <div className="w-full my-5">
          <ProfileExtendedCard key={profile.id} profile={profile} code={code} />
        </div>
      )}
    </div>
  );
};
