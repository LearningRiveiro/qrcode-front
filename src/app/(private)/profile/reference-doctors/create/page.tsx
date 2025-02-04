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
    <div className="flex flex-col min-h-[calc(100vh-64px)] min-w-screen justify-center items-center">
      <CreateReferenceDoctorForm profileId={profileId} />;
    </div>
  );
};

export default ReferenceDoctorCreate;
