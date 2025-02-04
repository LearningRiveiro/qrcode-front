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
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] min-w-screen justify-center items-center">
      <CreateMedicalHistoryForm profileId={profileId} />
    </div>
  );
};

export default MedicalHistoryCreate;
