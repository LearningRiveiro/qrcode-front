import { CreateProfileForm } from "@/components/profile/create-profile-form";
import { getCookie } from "@/lib/helpers";
import { redirect } from "next/navigation";

import React from "react";

const CreateProfilePage = async () => {
  const token = await getCookie("accessToken");
  if (!token) {
    redirect("/login");
  }
  return (
    <div className="flex  w-full h-full justify-center items-center bg-gray-800">
      <CreateProfileForm />
    </div>
  );
};

export default CreateProfilePage;
