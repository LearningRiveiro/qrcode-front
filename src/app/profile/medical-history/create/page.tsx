import { CreateMedicalHistoryForm } from "@/components/profile/create-medical-history-form";
import React from "react";

interface MedicalHistoryCreateProps {
  searchParams: { profileId: string };
}

const MedicalHistoryCreate = async ({
  searchParams,
}: MedicalHistoryCreateProps) => {
  const resolvedSearchParams = await searchParams;
  const profileId = await resolvedSearchParams?.profileId;

  if (!profileId) {
    return <div>No se ha encontrado el perfil</div>;
  }
  return <CreateMedicalHistoryForm profileId={profileId} />;
};

export default MedicalHistoryCreate;
