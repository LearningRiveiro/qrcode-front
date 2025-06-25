import { CreateReferenceDoctorForm } from "@/components/profile/create-reference-doctors-form";
import React from "react";

interface ReferenceDoctorCreateProps {
  searchParams: { profileId: string };
}

const ReferenceDoctorCreate = async ({
  searchParams,
}: ReferenceDoctorCreateProps) => {
  const resolvedSearchParams = await searchParams;
  const profileId = await resolvedSearchParams?.profileId;

  if (!profileId) {
    return <div>No se ha encontrado el perfil</div>;
  }

  return (
    <div className="flex flex-col w-full h-full justify-center items-center bg-gray-800">
      <CreateReferenceDoctorForm profileId={profileId} />;
    </div>
  );
};

export default ReferenceDoctorCreate;
