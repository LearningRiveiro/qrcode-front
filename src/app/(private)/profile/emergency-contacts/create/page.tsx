import { fetchActiveCountries } from "@/actions/countries-actions";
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

  const countries = await fetchActiveCountries();

  if (!profileId) {
    return (
      <div className="flex justify-center items-center">
        No se ha encontrado el perfil
      </div>
    );
  }
  return (
    <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-64px)]">
      <CreateEmergencyContactForm profileId={profileId} countries={countries} />
    </div>
  );
};

export default EmergencyContactCreate;
