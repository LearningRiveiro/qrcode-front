import { CreateProfileForm } from "@/components/profile/create-profile-form";
import React from "react";

const CreateProfilePage = () => {
  return (
    <div className="p-5 flex flex-col justify-center items-center gap-5 min-h-svh">
      <CreateProfileForm />
    </div>
  );
};

export default CreateProfilePage;
