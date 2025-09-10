import Button from "@/components/button/Button";
import { convertToDDMMYYYY } from "@/lib/helpers";
import { UpdateProfileType } from "@/lib/zod";
import { Edit, CornerDownLeft } from "lucide-react";
import Image from "next/image";
import React from "react";
import {
  capitalizeFirstLetter,
  capitalizeFirstLetterOfEachWord,
  formatDate,
  isUUID,
} from "../../../lib/utils";
type UpdateProfileTypeExtended = UpdateProfileType & {
  qrcode?: {
    code: string;
    company: {
      id: string;
    };
    suscription?: {
      id?: string;
      endDate?: string;
      startDate?: string;
      status?: string;
      plan: {
        type: string;
        renewalByCompany: boolean;
      };
    };
  };
};

const ProfileCard = ({ profile }: { profile: UpdateProfileTypeExtended }) => {
  console.log("profile", profile);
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
    qrcode: {
      suscription: {
        status = "Desconocido",
        endDate = "",
        id: suscriptionId = "",
        plan: { renewalByCompany = false } = {},
      } = {},
    } = {},
  } = profile;

  const today = new Date();
  const DaysFromNow = new Date();
  DaysFromNow.setDate(today.getDate() + Number(process.env.RENEW_AFTER_DAYS));

  const expirationDate = profile.qrcode?.suscription?.endDate
    ? new Date(profile.qrcode.suscription.endDate)
    : null;

  return (
    <div className="w-full md:max-w-[600px]  p-3 border border-gray-400 rounded-md shadow-lg shadow-black">
      <div className="w-full flex justify-between gap-5">
        <Button
          title="Volver"
          variant="secondary"
          size="xs"
          href={`/profile`}
          className="text-gray-400 hover:text-blue-500"
        >
          <CornerDownLeft size={20} />
        </Button>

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
      <div className="flex flex-col justify-between items-center gap-5 py-2 px-5">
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
        <h1 className="text-xl font-bold">
          {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
        </h1>
      </div>
      <div className=" text-sm space-y-3 my-5">
        <div className="flex justify-left items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">
            Fecha de nacimiento:
          </span>
          <span className="text-gray-200 font-bold">
            {dateOfBirth
              ? convertToDDMMYYYY(dateOfBirth)
              : "Fecha no disponible"}
          </span>
          <span className="ml-5 text-gray-200 font-bold">{age} años</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">Género:</span>
          <span className="text-gray-200 font-bold">{gender}</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">Tipo de documento:</span>
          <span className="text-gray-200 font-bold">{documentType}</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">
            Número de documento:
          </span>
          <span className="text-gray-200 font-bold">{documentNumber}</span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">
            Proveedor de seguro:
          </span>
          <span className="text-gray-200 font-bold">
            {capitalizeFirstLetterOfEachWord(insuranceProvider)}
          </span>
        </div>

        <div className="flex items-center text-gray-400">
          <span className="w-32 md:w-60 font-semibold">Número de seguro:</span>
          <span className="text-gray-200 font-bold">{insuranceNumber}</span>
        </div>

        <div className="flex items-center font-semibold text-gray-400">
          <span className="w-32 md:w-60 font-semibold">Código:</span>
          {profile?.qrcode?.code && (
            <span className="text-gray-200 font-bold">
              {profile.qrcode.code}
            </span>
          )}
        </div>

        {profile.qrcode?.suscription?.endDate && (
          <div className="flex items-center font-semibold text-gray-400">
            <span className="w-32 md:w-60 font-semibold">
              Fin de suscripción:
            </span>
            <span className="text-gray-200 font-bold">
              {formatDate(endDate)}
            </span>
          </div>
        )}

        {profile.qrcode?.suscription?.status && (
          <div className="flex items-center font-semibold text-gray-400">
            <span className="w-32 md:w-60 font-semibold">
              Estado de suscripción:
            </span>
            <span
              className={`text-gray-200 font-bold px-5 py-2 rounded-md ${
                status === "EXPIRED" ? "bg-red-500" : "bg-green-500"
              }`}
            >
              {capitalizeFirstLetter(status)}
            </span>
          </div>
        )}

        {profile.qrcode?.company &&
          profile.qrcode?.suscription?.status === "ACTIVE" &&
          expirationDate &&
          expirationDate <= DaysFromNow &&
          expirationDate > today && (
            <Button
              title="Renovar suscripción"
              variant="success"
              size="full"
              href={`/profile/qrcode/renew?suscription=${suscriptionId}`}
              className="mt-10"
            >
              Renovar Suscripción antes del vencimiento
            </Button>
          )}

        {(profile.qrcode?.suscription?.status === "EXPIRED" ||
          (expirationDate && expirationDate < today)) && (
          <Button
            title="Renovar suscripción"
            variant="success"
            size="full"
            href={`/profile/qrcode/renew?suscription=${suscriptionId}`}
            className="mt-10"
          >
            Renovar Suscripción
          </Button>
        )}

        {(profile.qrcode?.suscription?.status === "EXPIRED" ||
          (expirationDate && expirationDate < today)) &&
          profile.qrcode?.company &&
          profile.qrcode?.suscription?.plan.renewalByCompany &&
          isUUID(profile.qrcode?.company.id) && (
            <p className="text-black font-medium text-md bg-yellow-500 rounded-md text-center p-2">
              Suscripción vencida, consulte a la empresa para renovarla
            </p>
          )}
      </div>
    </div>
  );
};

export default ProfileCard;
