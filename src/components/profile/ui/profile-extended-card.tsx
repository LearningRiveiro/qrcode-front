import React from "react";
import { ExtendedProfile } from "../token-form";
import { PiKeyReturn } from "react-icons/pi";
import Link from "next/link";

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

  return (
    <div className="container mx-auto min-w-[400px]">
      <Link href={`/helpme/${code}`}>
        <PiKeyReturn size={40} color="white" />
      </Link>
      <div className="grid grid-cols-1  my-10 p-5 bg-gray-800 rounded-lg shadow-lg shadow-black  mx-auto  w-full gap-2">
        <div className=" ">
          <h1 className="text-xl font-bold">
            {firstName} {lastName}
          </h1>
        </div>
        <div className=" text-sm space-y-3 my-5">
          <div className="flex items-center text-gray-400">
            <span className="w-48 md:w-60 font-semibold">Edad:</span>
            <span className="text-gray-200 font-bold">{age} años</span>
          </div>

          <div className="flex items-center text-gray-400">
            <span className="w-48 md:w-60 font-semibold">Género:</span>
            <span className="text-gray-200 font-bold">{gender}</span>
          </div>

          <div className="flex items-center text-gray-400">
            <span className="w-48 md:w-60 font-semibold">
              Tipo de documento:
            </span>
            <span className="text-gray-200 font-bold">{documentType}</span>
          </div>

          <div className="flex items-center text-gray-400">
            <span className="w-48 md:w-60 font-semibold">
              Número de documento:
            </span>
            <span className="text-gray-200 font-bold">{documentNumber}</span>
          </div>

          <div className="flex items-center text-gray-400">
            <span className="w-48 md:w-60 font-semibold">
              Proveedor de seguro:
            </span>
            <span className="text-gray-200 font-bold">{insuranceProvider}</span>
          </div>

          <div className="flex items-center text-gray-400">
            <span className="w-48 md:w-60 font-semibold">
              Número de seguro:
            </span>
            <span className="text-gray-200 font-bold">{insuranceNumber}</span>
          </div>
        </div>
      </div>

      <hr className="border-t border-slate-700 " />

      {/* ********************************************** */}

      <div className="my-10 grid grid-cols-1 py-5 bg-gray-800   p-5  rounded-lg shadow-lg shadow-black  mx-auto  w-full gap-4">
        <h1 className="text-2xl font-bold pt-3 text-center">
          Datos de Salud Básicos
        </h1>
        <div className="flex flex-col text-gray-200">
          <span className="font-bold mb-1 underline">Alergias:</span>
          <span className="text-gray-400 font-semi-bold text-justify">
            {medicalHistory?.allergies || "No especificado"}
          </span>
        </div>
        <div className="flex flex-col text-gray-200">
          <p className="font-bold mb-1 underline">
            Grupo y Factor:
            <span className="ml-2 text-gray-400 font-semi-bold">
              {medicalHistory?.bloodType || "No especificado"}
            </span>
          </p>
        </div>
        <div className="flex flex-col text-gray-200">
          <span className="font-bold mb-1 underline">Cirugías:</span>
          <span className="text-gray-400 font-semi-bold text-justify">
            {medicalHistory?.surgeries || "No especificado"}
          </span>
        </div>
        <div className="flex flex-col text-gray-200">
          <span className="font-bold mb-1 underline">Patologías:</span>
          <span className="text-gray-400 font-semi- text-justify">
            {medicalHistory?.medicalConditions || "No especificado"}
          </span>
        </div>
      </div>

      <hr className="border-t border-slate-700" />
      {/* ********************************************* */}
      {medications.length > 0 && (
        <div className="text-sm space-y-3 p-5 border-b border-slate-700">
          <h1 className="text-xl text-center font-bold pt-3">Medicamentos</h1>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 py-5 ">
            {medications &&
              medications.map((medication) => {
                return (
                  <div
                    key={medication.id}
                    className="bg-gray-800 p-6 pt-4 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300 w-full gap-2"
                  >
                    <div className="flex justify-between items-center mb-5">
                      <h2 className="text-lg font-bold text-gray-200 ">
                        {medication.medicationName}
                      </h2>
                    </div>

                    <div className="flex items-center text-gray-400">
                      <span className="w-48 md:w-60 font-semibold">Dosis:</span>
                      <span className="text-gray-200 font-bold">
                        {medication.dosage}
                      </span>
                    </div>

                    <div className="flex items-center text-gray-400">
                      <span className="w-48 md:w-60 font-semibold">
                        Frecuencia:
                      </span>
                      <span className="text-gray-200 font-bold">
                        {medication.frequency}
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* ********************************************** */}

      {referenceDoctors.length > 0 && (
        <div className="text-sm space-y-3 p-5 border-b border-slate-700">
          <h1 className="text-xl text-center font-bold pt-3">
            Médicos de referencia
          </h1>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 py-5">
            {referenceDoctors &&
              referenceDoctors.map((doctor) => {
                return (
                  <div
                    key={doctor.id}
                    className="bg-gray-800 p-6 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300 text-sm"
                  >
                    <div className="flex justify-between items-center mb-5 ">
                      <h3 className="text-xl font-semibold text-white ">
                        {doctor.doctorName}
                      </h3>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="w-60 font-medium text-gray-300">
                          Especialidad:
                        </span>
                        <span className="text-gray-400">
                          {doctor.specialty}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="font-medium text-gray-300">
                          Teléfono:
                        </span>
                        <span className="text-gray-400">
                          {doctor.phoneNumber}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileExtendedCard;
