import { findProfileById } from "@/actions/profile-action";
import { EditProfileForm } from "@/components/profile/edit-profile-form";
import { convertToDDMMYYYY } from "@/lib/helpers";
import React from "react";

interface EditProfilePageProps {
  params: { id: string };
}

const EditProfilePage = async ({ params }: EditProfilePageProps) => {
  const { id } = await params;

  const profile = await findProfileById(id);

  profile.dateOfBirth = await convertToDDMMYYYY(profile.dateOfBirth);

  console.log(profile);

  return (
    <div>
      <EditProfileForm profile={profile} />
    </div>
  );
};

export default EditProfilePage;
