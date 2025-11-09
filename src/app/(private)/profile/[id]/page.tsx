import { findProfileById } from "@/actions/profile-action";
import Button from "@/components/button/Button";
import Image from "next/image";

import EscaneosCard from "@/components/escaneos/escaneos-card";
import EmergencyContactCard from "@/components/profile/ui/emergency-contact-card";
import MedicalHistoryCard from "@/components/profile/ui/medical-history-card";
import MedicationCard from "@/components/profile/ui/medication-card";
import ProfileCard from "@/components/profile/ui/profile-card";
import ReferenceDoctorCard from "@/components/profile/ui/reference-doctor-card";

import {
  EmergencyContact,
  Escaneo,
  Medication,
  ReferenceDoctor,
} from "@/lib/zod";
import { Edit, PlusIcon } from "lucide-react";

import React from "react";
import QrCard from "@/components/profile/ui/qr-card";
import { getUser } from "@/actions/users-actions";
import { redirect } from "next/navigation";
import QrCodeDownloadButton from "@/components/qrcodes/QrCodeDownloadButton";

export const revalidate = 10;

interface ProfilePageProps {
  params: { id: string };
}

const Profile = async ({ params }: ProfilePageProps) => {
  const { id } = await params;
  const url = `profile/${id}`;

  const res = await getUser();
  if (res.error) {
    redirect("/login?url=" + url);
  }

  const response = await findProfileById(id);

  if (response.error) {
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 w-full h-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <h1 className="text-3xl font-bold">{response.error}</h1>
        <h3 className="text-lg font-medium">{response.message}</h3>
        <Button
          title="Volver a loguearte"
          variant="primary"
          size="full"
          href={`/login?url=${url}`}
          className="text-gray-900 dark:text-gray-100"
        />
      </div>
    );
  }

  if (response.qrcode.isBlocked) {
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 w-full h-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <h1 className="text-3xl font-bold text-center text-red-600 dark:text-red-400">
          Este perfil está bloqueado por falta de pago
        </h1>
      </div>
    );
  }

  const {
    firstName,
    lastName,
    documentType,
    documentNumber,
    insuranceProvider,
    insuranceNumber,
    qrcode,
    age,
  } = response;

  return (
    <div className="min-h-screen w-full flex flex-col justify-start items-center gap-5 p-5 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      
      {/* Perfil y QR */}
      <div className="flex flex-col justify-start items-center gap-5 py-5 px-5 w-full">
        <ProfileCard profile={response} />
        <div className="flex justify-center items-center flex-wrap gap-5 py-5 px-5">
          <div className="flex flex-col items-center">
            <Image
              src={response.qrcode.url}
              alt="profile-image"
              width={205}
              height={205}
              className="mt-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm"
            />
            <QrCodeDownloadButton url={response.qrcode.url} />
          </div>
          <div className="flex flex-col items-center ">
            <QrCard
              firstName={firstName}
              lastName={lastName}
              url={qrcode.url}
              documentType={documentType}
              documentNumber={documentNumber}
              insuranceProvider={insuranceProvider}
              insuranceNumber={insuranceNumber}
              age={age}
              logo={qrcode.company?.logoUrl}
            />
          </div>
        </div>
      </div>

      <hr className="w-full border-gray-300 dark:border-gray-700" />

      {/* Contactos de emergencia */}
      <div className="container mx-auto py-5 flex flex-col justify-start items-center gap-5 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md">
        <div className="w-full flex justify-between items-center px-5">
          <h1 className="flex-1 text-center text-xl font-bold text-gray-900 dark:text-gray-100">
            Contactos de Emergencia
          </h1>
          {response.emergencyContacts.length < 3 && (
            <Button
              title="Agregar contacto de emergencia"
              variant="secondary"
              size="xs"
              href={`/profile/emergency-contacts/create?profileId=${id}`}
              className="text-gray-900 dark:text-gray-100"
            >
              <PlusIcon size={20} />
            </Button>
          )}
        </div>
        {response.emergencyContacts.length < 1 && !response.qrcode.isBlocked && (
          <Button
            title="Agregar contacto de emergencia"
            variant="success"
            size="sm"
            type="button"
            href={`/profile/emergency-contacts/create?profileId=${response.id}`}
          />
        )}
        <div className="w-full flex flex-col justify-center items-center p-5">
          <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {response.emergencyContacts.map((contact: EmergencyContact) => (
              <EmergencyContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        </div>
      </div>

      <hr className="w-full border-gray-300 dark:border-gray-700" />

      {/* Datos de salud */}
      <div className="container mx-auto border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md">
        <div className="flex justify-between items-center gap-5 py-5 px-5">
          <h1 className="flex-1 text-xl font-bold text-center text-gray-900 dark:text-gray-100">
            Datos de Salud Básicos
          </h1>
          {!response.medicalHistory ? (
            <Button
              title="Agregar datos de salud básicos"
              variant="secondary"
              size="xs"
              href={`/profile/medical-history/create?profileId=${id}`}
              className="text-gray-900 dark:text-gray-100"
            >
              <PlusIcon size={20} />
            </Button>
          ) : (
            <Button
              title="Editar datos de salud básicos"
              variant="secondary"
              size="xs"
              href={`/profile/medical-history/${response.medicalHistory?.id}`}
              className="text-gray-900 dark:text-gray-100"
            >
              <Edit size={20} />
            </Button>
          )}
        </div>
        <div className="p-5">
          {!response.medicalHistory ? (
            <p className="text-center text-gray-900 dark:text-gray-100">
              No tienes datos de salud básicos registrados
            </p>
          ) : (
            <MedicalHistoryCard medicalHistory={response.medicalHistory} />
          )}
        </div>
      </div>

      <hr className="w-full border-gray-300 dark:border-gray-700" />

      {/* Medicamentos */}
      <div className="container mx-auto border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md">
        <div className="flex justify-between items-center gap-5 py-5 px-5">
          <h1 className="flex-1 text-xl font-bold text-center text-gray-900 dark:text-gray-100">
            Medicamentos
          </h1>
          <Button
            title="Agregar medicamentos"
            variant="secondary"
            size="xs"
            href={`/profile/medications/create?profileId=${id}`}
            className="text-gray-900 dark:text-gray-100"
          >
            <PlusIcon size={20} />
          </Button>
        </div>
        <div className="py-5">
          {!response.medications || response.medications.length === 0 ? (
            <p className="text-center text-gray-900 dark:text-gray-100">
              No tienes medicamentos registrados
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 py-5 px-5">
              {response.medications.map((medication: Medication) => (
                <MedicationCard key={medication.id} medication={medication} />
              ))}
            </div>
          )}
        </div>
      </div>

      <hr className="w-full border-gray-300 dark:border-gray-700" />

      {/* Médicos */}
      <div className="container mx-auto border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md">
        <div className="flex justify-between items-center gap-5 py-5 px-5">
          <h1 className="flex-1 text-xl font-bold text-center text-gray-900 dark:text-gray-100">
            Médicos de referencia
          </h1>
          <Button
            variant="secondary"
            size="xs"
            href={`/profile/reference-doctors/create?profileId=${id}`}
            title="Agregar médico de referencia"
            className="text-gray-900 dark:text-gray-100"
          >
            <PlusIcon size={20} />
          </Button>
        </div>
        {response.referenceDoctors.length === 0 && (
          <p className="text-center text-gray-900 dark:text-gray-100">
            No tienes médicos registrados
          </p>
        )}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3 py-5 px-5">
          {response.referenceDoctors.map((doctor: ReferenceDoctor) => (
            <ReferenceDoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>

      <hr className="w-full border-gray-300 dark:border-gray-700" />

      {/* Escaneos */}
      <div className="container mx-auto border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md">
        <div className="flex justify-center items-center gap-5 py-5 px-5">
          <h1 className="text-center text-xl font-bold text-gray-900 dark:text-gray-100">
            Historial de Escaneos
          </h1>
        </div>
        {response.escaneos.length === 0 && (
          <p className="text-center text-gray-900 dark:text-gray-100">
            No tienes escaneos registrados
          </p>
        )}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 py-5 px-5">
          {response.escaneos.map((escaneo: Escaneo) => (
            <EscaneosCard key={escaneo.id} escaneo={escaneo} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default Profile;
