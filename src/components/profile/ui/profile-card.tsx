import Button from "@/components/button/Button";
import { convertToDDMMYYYY } from "@/lib/helpers";
import { UpdateProfileType } from "@/lib/zod";
import { Edit } from "lucide-react";
import Image from "next/image";
import React from "react";
import {
  capitalizeFirstLetter,
  capitalizeFirstLetterOfEachWord,
} from "../../../lib/utils";

const ProfileCard = ({ profile }: { profile: UpdateProfileType }) => {
  // Validate profile properties
  const {
    firstName = "N/A",
    lastName = "N/A",
    dateOfBirth,
    age = "",
    gender = "N/A",
    documentType = "N/A",
    documentNumber = "N/A",
    insuranceProvider = "N/A",
    insuranceNumber = "N/A",
    code = "N/A",
  } = profile;

  return (
    <div className="pb-3">
      <div className="flex justify-between items-center gap-5 py-2 px-5">
        <h1 className="text-xl font-bold">
          {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
        </h1>
        {profile.image && (
          <Image
            src={profile.image}
            alt="profile-image"
            width={205}
            height={205}
            className="mt-3 w-32 h-32 object-cover rounded-full mx-auto"
            priority={true}
          />
        )}

        <Button
          title="Editar perfil"
          variant="secondary"
          size="xs"
          href={`/profile/${profile.id}/edit`}
          className="text-gray-400 hover:text-blue-500"
        >
          <Edit size={20} />
        </Button>
      </div>
      <div className="ml-5 text-sm space-y-3 my-5">
        <div className="flex items-center text-gray-400">
          <span className="w-48 md:w-60 font-semibold">
            Fecha de nacimiento:
          </span>
          <span className="text-gray-200 font-bold">
            {dateOfBirth
              ? convertToDDMMYYYY(dateOfBirth)
              : "Fecha no disponible"}
          </span>
          <span className="ml-10 text-gray-200 font-bold">{age} años</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Género:</span>
          <span className="text-gray-200 font-bold">{gender}</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Tipo de documento:</span>
          <span className="text-gray-200 font-bold">{documentType}</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-48 md:w-60 font-semibold">
            Número de documento:
          </span>
          <span className="text-gray-200 font-bold">{documentNumber}</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-48 md:w-60 font-semibold">
            Proveedor de seguro:
          </span>
          <span className="text-gray-200 font-bold">
            {capitalizeFirstLetterOfEachWord(insuranceProvider)}
          </span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Número de seguro:</span>
          <span className="text-gray-200 font-bold">{insuranceNumber}</span>
        </div>

        <div className="flex items-center font-semibold text-gray-400">
          <span className="w-48 md:w-60 font-semibold">Código:</span>
          <span className="text-gray-200 font-bold">{code}</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
