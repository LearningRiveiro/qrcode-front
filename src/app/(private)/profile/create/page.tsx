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
    <div className="p-5 flex flex-col justify-center items-center gap-5 h-full bg-gray-800 w-full">
      <CreateProfileForm />
    </div>
  );
};

export default CreateProfilePage;
