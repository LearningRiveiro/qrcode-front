import { findProfileById } from "@/actions/profile-action";
import Button from "@/components/button/Button";
import EmergencyContactCard from "@/components/profile/ui/emergency-contact-card";
import MedicationCard from "@/components/profile/ui/medication-card";
import ReferenceDoctorCard from "@/components/profile/ui/reference-doctor-card";
import { formatDateToDDMMYYYY } from "@/lib/helpers";
import { EmergencyContact, Medication, ReferenceDoctor } from "@/lib/zod";
import { PlusIcon } from "lucide-react";

import React from "react";

export const revalidate = 10; // Para habilitar ISR

interface ProfilePageProps {
  params: { id: string };
}

const Profile = async ({ params }: ProfilePageProps) => {
  const { id } = await params; // Asegúrate de extraer `id` correctamente

  const response = await findProfileById(id); // Usa `id` aquí sin problemas

  if (response.error) {
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 min-h-screen">
        <h1 className="text-3xl font-bold">Error</h1>

        <h3 className="text-lg font-medium">{response.message}</h3>
      </div>
    );
  }

  return (
    <div className="container mx-auto min-w-[400px]">
      <h1 className="text-xl md:text-3xl font-bold py-2 text-center border border-b-2">
        {response.firstName} {response.lastName}
      </h1>

      <div className="ml-5 text-sm space-y-3 my-5">
        <div className="flex items-center  text-gray-400">
          <span className="w-48 md:w-60 font-semibold">
            Fecha de nacimiento:
          </span>
          <span className="text-gray-200 font-bold">
            {formatDateToDDMMYYYY(response.dateOfBirth)}
          </span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Género:</span>
          <span className="text-gray-200 font-bold">{response.gender}</span>
        </div>

        <div className="flex items-center  text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Tipo de documento:</span>
          <span className="text-gray-200 font-bold">
            {response.documentType}
          </span>
        </div>

        <div className="flex items-center  text-gray-400">
          <span className="w-48 md:w-60 font-semibold">
            Número de documento:
          </span>
          <span className="text-gray-200 font-bold">
            {response.documentNumber}
          </span>
        </div>

        <div className="flex items-center  text-gray-400">
          <span className="w-48 md:w-60 font-semibold">
            Proveedor de seguro:
          </span>
          <span className="text-gray-200 font-bold">
            {response.insuranceProvider}
          </span>
        </div>

        <div className="flex items-center  text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Número de seguro:</span>
          <span className="text-gray-200 font-bold">
            {response.insuranceNumber}
          </span>
        </div>

        <div className="flex items-center font-semibold text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Código:</span>
          <span className="text-gray-200 font-bold">{response.code}</span>
        </div>
      </div>

      <hr />

      {/* Contactos de Emergencia */}
      <div className="container mx-auto py-2">
        <div className="flex justify-between items-center gap-5 py-5 px-5">
          <h1 className="text-xl font-bold">Contactos de Emergencia</h1>
          <Button
            title="Agregar contacto"
            variant="secondary"
            size="xs"
            href={`/profile/emergency-contacts/create?profileId=${id}`}
          >
            <PlusIcon size={20} />
          </Button>
        </div>

        {response.emergencyContacts.length == 0 && (
          <p>No tienes contactos de emergencia registrados</p>
        )}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 py-5">
          {response.emergencyContacts.map((contact: EmergencyContact) => (
            // <div
            //   key={contact.id}
            //   className="bg-gray-800 p-6 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300"
            // >
            //   <h3 className="text-xl font-semibold text-white mb-4">
            //     Contacto
            //   </h3>

            //   <div className="space-y-2">
            //     <div className="flex justify-between text-sm">
            //       <span className="w-36 font-medium text-gray-300">
            //         Nombre:
            //       </span>
            //       <span className="text-gray-400">{contact.contactName}</span>
            //     </div>
            //     <div className="flex justify-between">
            //       <span className="font-medium text-gray-300">Relación:</span>
            //       <span className="text-gray-400">{contact.relationship}</span>
            //     </div>
            //     <div className="flex justify-between">
            //       <span className="font-medium text-gray-300">Teléfono:</span>
            //       <span className="text-gray-400">{contact.phoneNumber}</span>
            //     </div>
            //     <div className="flex justify-between">
            //       <span className="font-medium text-gray-300">Prioridad:</span>
            //       <span className="text-gray-400">{contact.ranking}</span>
            //     </div>
            //   </div>
            // </div>
            <EmergencyContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      </div>

      <hr />

      {/* Medicos */}
      <div className="container mx-auto py-2">
        <div className="flex justify-between items-center gap-5 py-5 px-5">
          <h1 className="text-xl font-bold">Médicos de referencia</h1>
          <Button
            variant="secondary"
            size="xs"
            href={`/profile/reference-doctors/create?profileId=${id}`}
            title="Crear médico de referencia"
          >
            <PlusIcon size={20} />
          </Button>
        </div>
        {response.referenceDoctors.length == 0 && (
          <p>No tienes médicos registrados</p>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 py-5">
          {response.referenceDoctors.length !== 0 &&
            response.referenceDoctors.map((doctor: ReferenceDoctor) => (
              // <div
              //   key={doctor.id}
              //   className="bg-gray-800 p-6 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300 text-sm"
              // >
              //   <h3 className="text-xl font-semibold text-white mb-4">
              //     Doctor
              //   </h3>

              //   <div className="space-y-2">
              //     <div className="flex justify-between">
              //       <span className=" w-48 font-medium text-gray-300">
              //         Nombre:
              //       </span>
              //       <span className="text-gray-400">{doctor.doctorName}</span>
              //     </div>
              //     <div className="flex justify-between">
              //       <span className="font-medium text-gray-300">
              //         Especialidad:
              //       </span>
              //       <span className="text-gray-400">{doctor.specialty}</span>
              //     </div>
              //     <div className="flex justify-between">
              //       <span className="font-medium text-gray-300">Email:</span>
              //       <span className="text-gray-400">{doctor.email}</span>
              //     </div>
              //     <div className="flex justify-between">
              //       <span className="font-medium text-gray-300">Teléfono:</span>
              //       <span className="text-gray-400">{doctor.phoneNumber}</span>
              //     </div>
              //   </div>
              // </div>
              <ReferenceDoctorCard key={doctor.id} doctor={doctor} />
            ))}
        </div>
      </div>

      <hr />

      {/* Historia Clínica Básica */}

      <div className="container mx-auto py-2">
        <div className="flex justify-between items-center gap-5 py-5 px-5">
          <h1 className="text-xl font-bold">Historia Clínica Básica</h1>
          <Button
            title="Agregar historia clínica básica"
            variant="primary"
            size="xs"
            href="/medical-history/create"
          />
        </div>
        <div>
          {!response.medicalHistory ? (
            <p>No tienes historia clínica básica registrada</p>
          ) : (
            <div className="ml-5 text-sm space-y-3 my-5">
              <div className="flex items-center text-gray-400">
                <span className="w-48 md:w-60 font-semibold">Alergias:</span>
                <span className="text-gray-200 font-bold">
                  {response.medicalHistory?.allergies || "No especificado"}
                </span>
              </div>

              <div className="flex items-center text-gray-400">
                <span className="w-48 md:w-60 font-semibold">
                  Grupo y Factor:
                </span>
                <span className="text-gray-200 font-bold">
                  {response.medicalHistory?.bloodType || "No especificado"}
                </span>
              </div>

              <div className="flex items-center text-gray-400">
                <span className="w-48 md:w-60 font-semibold">Cirugías:</span>
                <span className="text-gray-200 font-bold">
                  {response.medicalHistory?.surgeries || "No especificado"}
                </span>
              </div>

              <div className="flex items-center text-gray-400">
                <span className="w-48 md:w-60 font-semibold">Patologías:</span>
                <span className="text-gray-200 font-bold">
                  {response.medicalHistory?.medicalConditions ||
                    "No especificado"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <hr />

      {/* Medicaciones */}
      <div className="container mx-auto py-2">
        <div className="flex justify-between items-center gap-5 py-5 px-5">
          <h1 className="text-xl font-bold">Medicamentos</h1>
          <Button
            title="Agregar medicamentos"
            variant="primary"
            size="xs"
            href="/medical-history/create"
          />
        </div>
        <div>
          {!response.medicalHistory?.medications ||
          response.medicalHistory?.medications.length === 0 ? (
            <p>No tienes medicamentos registrados</p>
          ) : (
            <div>
              {response.medicalHistory.medications.map(
                (medication: Medication) => (
                  // <div key={medication.id}>
                  //   {medication.medicationName} - {medication.dosage} -{" "}
                  //   {medication.frequency}
                  // </div>
                  // <div
                  //   key={medication.id}
                  //   className="ml-5 text-sm space-y-3 my-5 flex flex-col bg-gray-800 p-5 rounded-lg shadow-md"
                  // >
                  //   <div className="flex items-center text-gray-400">
                  //     <span className="w-48 md:w-60 font-semibold">
                  //       Nombre:
                  //     </span>
                  //     <span className="text-gray-200 font-bold">
                  //       {medication.medicationName}
                  //     </span>
                  //     <div className="flex gap-2">
                  //       {/* Edit Icon */}
                  //       <button
                  //         className="text-gray-400 hover:text-blue-500"
                  //         aria-label="Edit"
                  //       >
                  //         <Edit size={20} />
                  //       </button>
                  //       {/* Delete Icon */}
                  //       <button
                  //         className="text-gray-400 hover:text-red-500"
                  //         aria-label="Delete"
                  //       >
                  //         <Trash size={20} />
                  //       </button>
                  //     </div>
                  //   </div>

                  //   <div className="flex items-center text-gray-400">
                  //     <span className="w-48 md:w-60 font-semibold">Dosis:</span>
                  //     <span className="text-gray-200 font-bold">
                  //       {medication.dosage}
                  //     </span>
                  //   </div>

                  //   <div className="flex items-center text-gray-400">
                  //     <span className="w-48 md:w-60 font-semibold">
                  //       Frecuencia:
                  //     </span>
                  //     <span className="text-gray-200 font-bold">
                  //       {medication.frequency}
                  //     </span>
                  //   </div>
                  // </div>
                  <MedicationCard key={medication.id} medication={medication} />
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

// "id": "2ce88b9b-f604-498b-a957-de9ec5b1f474",
// "medicationName": "Tafirol",
// "dosage": "1gr",
// "frequency": " 1  x dia",
// "medicalHistoryId": "603ee383-b67c-4359-9eaa-0b4606f21e50"
