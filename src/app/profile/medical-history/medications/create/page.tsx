import { CreateMedicationForm } from "@/components/profile/create-medication-form";
import React from "react";

interface MedicationCreateProps {
  searchParams: { profileId: string; medicalHistoryId: string };
}

const MedicationCreate = async ({ searchParams }: MedicationCreateProps) => {
  const resolvedSearchParams = await searchParams;
  const profileId = await resolvedSearchParams?.profileId;
  const medicalHistoryId = await resolvedSearchParams?.medicalHistoryId;

  if (!profileId) {
    return <div>No se ha encontrado el perfil</div>;
  }
  return (
    <CreateMedicationForm
      profileId={profileId}
      medicalHistoryId={medicalHistoryId}
    />
  );
};

export default MedicationCreate;
