"use client";

// Se mantiene el contrato de interfaz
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
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { PiKeyReturn } from "react-icons/pi";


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
  
  // Usar card-bg y background universal
  const statusMessageClass = "text-center text-3xl font-bold p-10 bg-card-bg text-foreground rounded-xl shadow-xl";

  if (profile?.qrcode?.suscription?.status === "EXPIRED") {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen w-full p-5 bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil tiene la suscripción expirada
        </h3>
      </div>
    );
  }

  if (profile?.qrcode?.isBlocked) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen w-full p-5 bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil está bloqueado por falta de pago
        </h3>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto text-foreground bg-background min-h-screen">
      {!profile ? (
        <div className="flex justify-center items-center min-h-screen w-full p-5">
            {/* Contenedor principal usa card-bg */}
            <div className="w-full border border-gray-300 dark:border-gray-700 shadow-2xl rounded-xl p-6 sm:max-w-md mx-auto bg-card-bg text-foreground">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-center text-primary-blue dark:text-sky-400">
                        Acceso a Datos Médicos
                    </h1>
                    <Link href={`/helpme/${code}`}>
                        <PiKeyReturn size={30} className="text-secondary-blue hover:text-primary-blue transition-colors"/>
                    </Link>
                </div>
              
              <p className="text-sm mb-4 text-center text-gray-600 dark:text-gray-300">
                  Ingresa el código PIN proporcionado por el contacto de emergencia para acceder a la información de salud.
              </p>

              <form onSubmit={form.handleSubmit(onSubmit)} className="">
                <div>
                  <div className="relative">
                    <input
                      type={show ? "text" : "password"}
                      placeholder="PIN de Seguridad"
                      {...form.register("password")}
                      className="mt-1 text-foreground block w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-primary-blue focus:border-primary-blue sm:text-sm bg-background dark:bg-gray-700"
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-500 dark:text-gray-400 hover:text-primary-blue transition-colors focus:outline-none"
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
                    <p className="text-center p-2 mt-5 rounded border border-red-600 text-red-600">
                      {error}
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center gap-5 mt-5">
                  <Button
                    type="button"
                    title="Volver"
                    variant="secondary"
                    size="md"
                    href={`/helpme/${code}`}
                    className="w-1/2"
                  />
                  <Button
                    type="submit"
                    title="Ver Datos"
                    variant="primary"
                    size="md"
                    disabled={isPending}
                    className="w-1/2"
                  />
                </div>
              </form>
            </div>
        </div>
      ) : (
        <div className="w-full my-5">
          <ProfileExtendedCard key={profile.id} profile={profile} code={code} />
        </div>
      )}
    </div>
  );
};
