// import { EditUserForm } from "@/components/profile/edit-user-form";

import { getUser } from "@/actions/users-actions";
import { EditUserForm } from "@/components/profile/edit-user-form";

import React from "react";

const EditUserPage = async () => {
  const response = await getUser();
  const user = response.data;

  return (
    <div className="flex flex-col w-full h-full justify-center items-center bg-gray-800">
      <EditUserForm user={user} />
    </div>
  );
};

export default EditUserPage;
