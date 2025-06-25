import Button from "@/components/button/Button";
import { UserType } from "@/lib/zod";

import { Edit } from "lucide-react";

import React from "react";
import { capitalizeFirstLetter } from "../../../lib/utils";

const ProfileCard = ({ user }: { user: UserType }) => {
  // Validate profile properties
  const { firstName, lastName, email } = user;

  return (
    <div className="pb-3">
      <div className="flex justify-between items-center gap-5 py-2 px-5 w-full min-w-[400px]">
        <h1 className="text-3xl font-bold">Usuario</h1>

        <Button
          title="Editar perfil"
          variant="secondary"
          size="xs"
          href={`/user/edit`}
          className="text-gray-400 hover:text-blue-500"
        >
          <Edit size={20} />
        </Button>
      </div>
      <div className="ml-5 text-sm space-y-3 my-5">
        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">Nombre:</span>
          <span className="text-gray-200 font-bold">
            {capitalizeFirstLetter(firstName)}
          </span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">Apellido:</span>
          <span className="text-gray-200 font-bold">
            {capitalizeFirstLetter(lastName)}
          </span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">Email:</span>
          <span className="text-gray-200 font-bold">{email.toLowerCase()}</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
