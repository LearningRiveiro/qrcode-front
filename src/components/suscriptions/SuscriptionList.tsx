import Image from "next/image";
import React from "react";
import { capitalizeFirstLetter } from "../../lib/utils";

export interface QrCodes {
  id: string;
  code: string;
  url: string;
  isActive: boolean;
  suscription: Suscription;
  profile: Profile;
}

export interface Profile {
  firstName: string;
  lastName: string;
}

export interface Suscription {
  id: string;
  startDate: Date;
  endDate: Date;
  status: "ACTIVE" | "PENDING" | "EXPIRED" | "CANCELED" | "INACTIVE";
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "ACTIVE":
      return "bg-green-500 text-white";
    case "PENDING":
      return "bg-yellow-500 text-white";
    case "EXPIRED":
      return "bg-red-500 text-white";
    case "CANCELED":
      return "bg-gray-500 text-white";
    default:
      return "bg-gray-400 text-white";
  }
};

const SuscriptionList = ({ qrcodes }: { qrcodes: QrCodes[] }) => {
  return (
    <div className="bg-gray-800 h-full p-4 md:p-6 ">
      {/* Header */}
      <div className="mb-8 ">
        <h1 className="text-white text-2xl md:text-3xl font-bold text-center mb-6">
          Suscripciones
        </h1>
      </div>

      {/* Grid Container */}
      <div className="bg-gray-700 rounded-lg overflow-hidden shadow-lg container mx-auto">
        {/* Header Grid */}
        <div className="hidden lg:grid lg:grid-cols-6 bg-gray-600 text-white text-sm font-semibold">
          <div className="p-2 border-r border-gray-500 max-w-32">QR</div>
          <div className="p-2 border-r border-gray-500 ">CÓDIGO</div>
          <div className="p-2 border-r border-gray-500 text-center">INICIO</div>
          <div className="p-2 border-r border-gray-500 text-center">VTO</div>
          <div className="p-2 border-r border-gray-500 text-center">ESTADO</div>
          <div className="p-2 text-center">USADO</div>
        </div>

        {/* Orders Grid */}
        <div className="divide-y divide-gray-600">
          {qrcodes.map((qrcode, index) => (
            <div key={qrcode.id}>
              {/* Desktop Grid Layout */}
              <div
                className={`hidden lg:grid lg:grid-cols-6 text-white text-sm ${
                  index % 2 === 0 ? "bg-gray-800" : "bg-gray-650"
                }`}
              >
                <div className="p-4 border-r border-gray-600 flex items-center max-w-32">
                  <Image
                    src={qrcode.url}
                    alt={qrcode.code}
                    width={75}
                    height={75}
                    className=""
                  />
                </div>

                <div className="p-4 border-r border-gray-600 flex items-center justify-start">
                  <span className="font-medium text-gray-200">
                    {qrcode.code}
                  </span>
                </div>

                <div className="p-4 border-r border-gray-600 flex items-center justify-center">
                  <span className="text-gray-200">
                    {/* {new Date(qrcode.suscription.startDate).toLocaleDateString(
                      "es-ES"
                    )} */}
                    {new Date(qrcode.suscription.startDate).toLocaleDateString(
                      "es-AR",
                      {
                        timeZone: "UTC",
                      }
                    )}
                  </span>
                </div>

                <div className="p-4 border-r border-gray-600 flex items-center justify-center">
                  <span className="text-gray-200">
                    {new Date(qrcode.suscription.endDate).toLocaleDateString(
                      "es-AR",
                      {
                        timeZone: "UTC",
                      }
                    )}
                  </span>
                </div>

                <div className="p-4 border-r border-gray-600 flex items-center justify-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                      qrcode.suscription.status
                    )}`}
                  >
                    {qrcode.suscription.status}
                  </span>
                </div>

                <div className="p-4 border-r border-gray-600 flex items-center justify-center">
                  <span className="font-bold text-white">
                    {capitalizeFirstLetter(qrcode.profile?.firstName) ||
                      "No asignado aún"}{" "}
                    {""}
                    {capitalizeFirstLetter(qrcode.profile?.lastName) || ""}
                  </span>
                </div>
              </div>

              {/* Mobile Card Layout */}
              <div
                className={`lg:hidden p-4 ${
                  index % 2 === 0 ? "bg-gray-700" : "bg-gray-650"
                } hover:bg-gray-600 transition-colors duration-200 `}
              >
                <div className="grid grid-cols-1 gap-3 ">
                  <div className="flex justify-end items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                        qrcode.suscription.status
                      )}`}
                    >
                      {qrcode.suscription.status}
                    </span>
                  </div>

                  <div className="text-gray-300 text-sm">
                    <span className="text-gray-400">Inicio: </span>
                    {new Date(qrcode.suscription.startDate).toLocaleDateString(
                      "es-ES"
                    )}
                  </div>

                  <div className="text-gray-300 text-sm">
                    <span className="text-gray-400">VTO: </span>
                    {new Date(qrcode.suscription.endDate).toLocaleDateString(
                      "es-ES"
                    )}
                  </div>

                  <div className="text-gray-300 text-sm">
                    <span className="text-gray-400">Perfil: </span>
                    {qrcode.profile?.firstName || "No asignado aún"}{" "}
                    {qrcode.profile?.lastName || ""}
                  </div>

                  <Image
                    width={75}
                    height={75}
                    src={qrcode.url}
                    alt={qrcode.code}
                    className="h-20 w-20 object-contain mt-2"
                    priority
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SuscriptionList;
