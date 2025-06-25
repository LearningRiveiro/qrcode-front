import { CreateMedicationForm } from "@/components/profile/create-medication-form";
import React from "react";

interface MedicationCreateProps {
  searchParams: { profileId: string; medicalHistoryId: string };
}

const MedicationCreate = async ({ searchParams }: MedicationCreateProps) => {
  const resolvedSearchParams = await searchParams;
  const profileId = await resolvedSearchParams?.profileId;

  if (!profileId) {
    return <div>No se ha encontrado el perfil</div>;
  }
  return (
    <div className="flex flex-col w-full h-full justify-center items-center bg-gray-800">
      <CreateMedicationForm profileId={profileId} />
    </div>
  );
};

export default MedicationCreate;
