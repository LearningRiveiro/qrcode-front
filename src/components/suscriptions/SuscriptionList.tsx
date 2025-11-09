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
      return "bg-green-500/90 dark:bg-green-600/80 text-white";
    case "PENDING":
      return "bg-yellow-400/90 dark:bg-yellow-500/70 text-black dark:text-gray-900";
    case "EXPIRED":
      return "bg-red-500/90 dark:bg-red-600/80 text-white";
    case "CANCELED":
      return "bg-gray-400/80 dark:bg-gray-600/70 text-white";
    default:
      return "bg-muted text-foreground";
  }
};

const SuscriptionList = ({ qrcodes }: { qrcodes: QrCodes[] }) => {
  return (
    <div className="bg-background text-foreground w-full h-full p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-6">
          Suscripciones
        </h1>
      </div>

      {/* Grid Container */}
      <div
        className="bg-card rounded-lg overflow-hidden shadow-md 
        border border-slate-300 dark:border-slate-700 
        container mx-auto transition-colors duration-300"
      >
        {/* Header Grid */}
        <div
          className="hidden lg:grid lg:grid-cols-6 
          bg-muted text-muted-foreground text-sm font-semibold 
          border-b border-slate-300 dark:border-slate-700"
        >
          <div className="p-2 border-r border-slate-300 dark:border-slate-700 max-w-32">
            QR
          </div>
          <div className="p-2 border-r border-slate-300 dark:border-slate-700">
            CÓDIGO
          </div>
          <div className="p-2 border-r border-slate-300 dark:border-slate-700 text-center">
            INICIO
          </div>
          <div className="p-2 border-r border-slate-300 dark:border-slate-700 text-center">
            VTO
          </div>
          <div className="p-2 border-r border-slate-300 dark:border-slate-700 text-center">
            ESTADO
          </div>
          <div className="p-2 text-center">USADO</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-300 dark:divide-slate-700">
          {qrcodes.map((qrcode, index) => (
            <div key={qrcode.id}>
              {/* Desktop Layout */}
              <div
                className={`hidden lg:grid lg:grid-cols-6 text-sm ${
                  index % 2 === 0
                    ? "bg-card"
                    : "bg-muted/50 dark:bg-muted/40"
                } hover:bg-muted/70 dark:hover:bg-muted/30 transition-colors`}
              >
                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center max-w-32">
                  <Image
                    src={qrcode.url}
                    alt={qrcode.code}
                    width={75}
                    height={75}
                    className="rounded-md"
                  />
                </div>

                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center justify-start">
                  <span className="font-medium">{qrcode.code}</span>
                </div>

                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center justify-center">
                  <span>
                    {new Date(qrcode.suscription.startDate).toLocaleDateString(
                      "es-AR",
                      { timeZone: "UTC" }
                    )}
                  </span>
                </div>

                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center justify-center">
                  <span>
                    {new Date(qrcode.suscription.endDate).toLocaleDateString(
                      "es-AR",
                      { timeZone: "UTC" }
                    )}
                  </span>
                </div>

                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center justify-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                      qrcode.suscription.status
                    )}`}
                  >
                    {qrcode.suscription.status}
                  </span>
                </div>

                <div className="p-4 flex items-center justify-center font-semibold">
                  {qrcode.profile?.firstName
                    ? `${capitalizeFirstLetter(
                        qrcode.profile.firstName
                      )} ${capitalizeFirstLetter(qrcode.profile.lastName)}`
                    : "No asignado aún"}
                </div>
              </div>

              {/* Mobile Layout */}
              <div
                className={`lg:hidden p-4 ${
                  index % 2 === 0
                    ? "bg-card"
                    : "bg-muted/50 dark:bg-muted/40"
                } hover:bg-muted/70 dark:hover:bg-muted/30 transition-colors`}
              >
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex justify-end items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                        qrcode.suscription.status
                      )}`}
                    >
                      {qrcode.suscription.status}
                    </span>
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">Inicio: </span>
                    {new Date(qrcode.suscription.startDate).toLocaleDateString(
                      "es-AR"
                    )}
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">VTO: </span>
                    {new Date(qrcode.suscription.endDate).toLocaleDateString(
                      "es-AR"
                    )}
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">Perfil: </span>
                    {qrcode.profile?.firstName
                      ? `${capitalizeFirstLetter(
                          qrcode.profile.firstName
                        )} ${capitalizeFirstLetter(qrcode.profile.lastName)}`
                      : "No asignado aún"}
                  </div>

                  <Image
                    width={75}
                    height={75}
                    src={qrcode.url}
                    alt={qrcode.code}
                    className="h-20 w-20 object-contain mt-2 rounded-md"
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
