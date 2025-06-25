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

  return (
    <div className="flex flex-col w-full h-full justify-center items-center bg-gray-800">
      <EditProfileForm profile={profile} />
    </div>
  );
};

export default EditProfilePage;
