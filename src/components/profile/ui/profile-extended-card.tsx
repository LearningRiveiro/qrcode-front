import React from "react";
import { ExtendedProfile } from "../token-form";
import { PiKeyReturn } from "react-icons/pi";
import Link from "next/link";
import { capitalizeFirstLetter, capitalizeFirstLetterOfEachWord } from "@/lib/utils";

const ProfileExtendedCard = ({
  profile,
  code,
}: {
  profile: ExtendedProfile;
  code: string;
}) => {
  // Validate profile properties
  const {
    firstName = "N/A",
    lastName = "N/A",
    age = "N/A",
    gender = "N/A",
    documentType = "N/A",
    documentNumber = "N/A",
    insuranceProvider = "N/A",
    insuranceNumber = "N/A",
    medicalHistory,
    medications,
    referenceDoctors,
  } = profile;

  // Estilos de texto y contenedor actualizados
  const infoRowClass = "flex justify-between items-start py-2 border-b border-gray-200 dark:border-gray-700";
  const labelClass = "font-semibold text-gray-500 dark:text-gray-400 min-w-[120px]";
  const valueClass = "text-right font-bold text-foreground";
  const cardContainerClass = "bg-card-bg shadow-2xl rounded-xl p-6 sm:p-8 space-y-6";

  return (
    <div className="container mx-auto min-h-screen p-5 sm:p-10 bg-background">
      
      {/* Botón de retorno al inicio del contenido, ya que el Navbar está oculto */}
      <Link href={`/helpme/${code}`} className="inline-flex items-center text-primary-blue hover:text-secondary-blue transition-colors mb-6">
        <PiKeyReturn size={30} />
        <span className="ml-2 font-medium">Volver a Contactos</span>
      </Link>
      
      <div className={`${cardContainerClass} max-w-4xl mx-auto border border-gray-200 dark:border-gray-700`}>
        <h1 className="text-3xl font-extrabold text-center text-primary-blue dark:text-sky-400">
          Perfil Médico de {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
        </h1>

        {/* Sección de Datos Personales */}
        <div className="space-y-2 border border-gray-300 dark:border-gray-700 p-4 rounded-lg bg-background dark:bg-gray-700/50">
          <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2 mb-4">
            Datos Personales
          </h2>
          
          <div className={infoRowClass}>
            <span className={labelClass}>Edad:</span>
            <span className={valueClass}>{age} años</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Género:</span>
            <span className={valueClass}>{gender}</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Documento:</span>
            <span className={valueClass}>{documentType}: {documentNumber}</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Aseguradora:</span>
            <span className={valueClass}>{capitalizeFirstLetterOfEachWord(insuranceProvider)}</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Nº Seguro:</span>
            <span className={valueClass}>{insuranceNumber}</span>
          </div>
        </div>

        {/* Sección de Datos de Salud Básicos */}
        {medicalHistory && (
          <div className="pt-6 space-y-3 border-t border-gray-300 dark:border-gray-700">
            <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2 mb-4">
              Historial Médico Básico
            </h2>
            
            <div className={infoRowClass}>
              <span className={labelClass}>Grupo Sanguíneo:</span>
              <span className={valueClass}>{medicalHistory.bloodType || "No especificado"}</span>
            </div>
            
            <div className="flex flex-col py-2 border-b border-gray-200 dark:border-gray-700">
              <span className="font-semibold text-gray-500 dark:text-gray-400 mb-1">Alergias:</span>
              <p className="text-foreground pt-1 text-justify">
                {medicalHistory.allergies || "No especificado"}
              </p>
            </div>
            
            <div className="flex flex-col py-2 border-b border-gray-200 dark:border-gray-700">
              <span className="font-semibold text-gray-500 dark:text-gray-400 mb-1">Cirugías:</span>
              <p className="text-foreground pt-1 text-justify">
                {medicalHistory.surgeries || "No especificado"}
              </p>
            </div>
            
            <div className="flex flex-col pt-2">
              <span className="font-semibold text-gray-500 dark:text-gray-400 mb-1">Patologías / Condiciones:</span>
              <p className="text-foreground pt-1 text-justify">
                {medicalHistory.medicalConditions || "No especificado"}
              </p>
            </div>
          </div>
        )}

        {/* Sección de Medicamentos */}
        {medications && medications.length > 0 && (
          <div className="pt-6 space-y-4 border-t border-gray-300 dark:border-gray-700">
            <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2">
              Medicación Actual
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {medications.map((medication) => (
                <div key={medication.id} className="p-4 rounded-lg border border-primary-blue/50 dark:border-secondary-blue/50 bg-background dark:bg-gray-700/50 shadow-md">
                  <p className="font-extrabold text-primary-blue dark:text-sky-400 mb-2 text-lg border-b border-gray-300 dark:border-gray-600 pb-1">
                    {capitalizeFirstLetter(medication.medicationName)}
                  </p>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Dosis:</span>
                    <span className="font-medium text-foreground">{medication.dosage}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Frecuencia:</span>
                    <span className="font-medium text-foreground">{medication.frequency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sección de Médicos de Referencia */}
        {referenceDoctors && referenceDoctors.length > 0 && (
          <div className="pt-6 space-y-4 border-t border-gray-300 dark:border-gray-700">
            <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2">
              Médicos de Referencia
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {referenceDoctors.map((doctor) => (
                <div key={doctor.id} className="p-4 rounded-lg border border-primary-blue/50 dark:border-secondary-blue/50 bg-background dark:bg-gray-700/50 shadow-md">
                  <p className="font-extrabold text-primary-blue dark:text-sky-400 mb-2 text-lg border-b border-gray-300 dark:border-gray-600 pb-1">
                    {capitalizeFirstLetterOfEachWord(doctor.doctorName)}
                  </p>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Especialidad:</span>
                    <span className="font-medium text-foreground">{capitalizeFirstLetterOfEachWord(doctor.specialty)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Teléfono:</span>
                    <span className="font-medium text-foreground">{doctor.phoneNumber}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileExtendedCard;
