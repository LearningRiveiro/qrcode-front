import { findProfileById } from "@/actions/profile-action";
import { EmergencyContact, Medication, ReferenceDoctor } from "@/lib/zod";

import React from "react";

const Profile = async ({ params }: { params: { id: string } }) => {
  const response = await findProfileById(params.id);

  if (response.error) {
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 min-h-screen">
        <h1 className="text-3xl font-bold">Error</h1>

        <h3 className="text-lg font-medium">{response.message}</h3>
      </div>
    );
  }

  console.log(response);

  return (
    <div>
      <h1>Perfil </h1>
      <ul>
        <li>ID: {response.id}</li>
        <li>First Name: {response.firstName}</li>
        <li>Last Name: {response.lastName}</li>
        <li>Date of Birth: {response.dateOfBirth}</li>
        <li>Gender: {response.gender}</li>
        <li>Document Type: {response.documentType}</li>
        <li>Document Number: {response.documentNumber}</li>
        <li>Insurance Provider: {response.insuranceProvider}</li>
        <li>Insurance Number: {response.insuranceNumber}</li>
        <li>Code: {response.code}</li>
      </ul>

      {/* Contactos de Emergencia */}
      <div className="p-5 flex flex-col justify-center items-center gap-5">
        <h1>Contactos de Emergencia</h1>
        {response.emergencyContacts.map((contact: EmergencyContact) => (
          <ul key={contact.id}>
            <li>Nombre: {contact.contactName}</li>
            <li>Relación: {contact.relationship}</li>
            <li>Teléfono: {contact.phoneNumber}</li>
            <li>Prioridad: {contact.ranking}</li>
          </ul>
        ))}
      </div>

      {/* Medicos */}
      <div className="p-5 flex flex-col justify-center items-center gap-5">
        <h1>Médicos de cabecera</h1>
        {response.referenceDoctors.map((doctor: ReferenceDoctor) => (
          <ul key={doctor.id}>
            <li>Nombre: {doctor.doctorName}</li>
            <li>Especialidad: {doctor.specialty}</li>
            <li>Email: {doctor.email}</li>
            <li>Teléfono: {doctor.phoneNumber}</li>
          </ul>
        ))}
      </div>

      {/* Historia Clínica Básica */}
      <div className="p-5 flex flex-col justify-center items-center gap-5">
        <h1>Historia Clínica Básica</h1>
        <ul>
          <li>Alergias: {response.medicalHistory.allergies}</li>
          <li>Grupo y Factor: {response.medicalHistory.bloodType}</li>
          <li>Email: {response.medicalHistory.email}</li>
          <li>Patologías: {response.medicalHistory.medicalConditions}</li>
        </ul>
      </div>

      {/* Medicaciones */}
      <div className="p-5 flex flex-col justify-center items-center gap-5">
        <h1>Medicamentos</h1>
        <ul>
          {response.medicalHistory.medications.map((medication: Medication) => (
            <li key={medication.id}>
              {medication.medicationName} - {medication.dosage} -{" "}
              {medication.frequency}
            </li>
          ))}
        </ul>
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
