// import { EditUserForm } from "@/components/profile/edit-user-form";

import { getUser } from "@/actions/users-actions";
import { EditUserForm } from "@/components/profile/edit-user-form";

import React from "react";

const EditUserPage = async () => {
  const response = await getUser();
  const user = response.data;
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] min-w-screen justify-center items-center">
      <EditUserForm user={user} />
    </div>
  );
};

export default EditUserPage;
