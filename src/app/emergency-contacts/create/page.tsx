import { CreateEmergencyContactForm } from "@/components/profile/create-emergency-contacts-form";
import React from "react";

interface EmergencyContactCreateProps {
  searchParams: { profileId: string };
}

const EmergencyContactCreate = async ({
  searchParams,
}: EmergencyContactCreateProps) => {
  const resolvedSearchParams = await searchParams;
  const profileId = await resolvedSearchParams?.profileId;

  if (!profileId) {
    return <div>No se ha encontrado el perfil</div>;
  }
  return <CreateEmergencyContactForm profileId={profileId} />;
};

export default EmergencyContactCreate;
