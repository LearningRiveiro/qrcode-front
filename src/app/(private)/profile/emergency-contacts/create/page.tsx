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
    <div className=" flex justify-center items-center w-full h-full bg-gray-800 p-5">
      <CreateEmergencyContactForm profileId={profileId} countries={countries} />
    </div>
  );
};

export default EmergencyContactCreate;
