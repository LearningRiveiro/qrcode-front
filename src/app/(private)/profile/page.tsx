import { fetchProfiles } from "@/actions/profile-action";
import { getUser } from "@/actions/users-actions";

import Button from "@/components/button/Button";
//import UserCard from "@/components/profile/ui/user-card";
import Image from "next/image";

import Link from "next/link";
import { redirect } from "next/navigation";
import { FaUserPlus } from "react-icons/fa6";

import React from "react";
import { capitalizeFirstLetter } from "@/lib/utils";

const ProfilePage = async () => {
  const response = await getUser();
  if (response.error) {
    redirect("/login");
  }
  //const user = response.data;

  const profiles = await fetchProfiles();

  return (
    <div className="flex flex-col justify-center items-center gap-5   bg-gray-800 w-full h-full p-5">
      {/* <UserCard user={user} /> */}

      <h1 className="text-3xl font-bold">Perfiles</h1>

      <Button
        title="Crear un perfil"
        variant="primary"
        size="md"
        href="/profile/create"
      />

      {profiles.length === 0 && (
        <div className="text-center">
          <p className="text-lg font-medium">No tenes aun ningun perfil</p>
        </div>
      )}

      <div className=" flex flex-row  justify-center items-start mt-20 gap-5 w-full h-full bg-gray-800  flex-wrap py-2 ">
        {profiles.map(
          (profile: {
            id: string;
            firstName: string;
            lastName: string;
            image: string;
            qrcode: {
              code: string;
              suscription: {
                id: string;
                status: string;
                advice1: boolean;
                advice2: boolean;
                advice3: boolean;
                plan: {
                  type: string;
                  renewalByCompany: boolean;
                };
              };
              isBlocked: boolean;
              company: {
                id: string;
              };
            };
            emergencyContacts: [];
          }) => (
            <div
              key={profile.id}
              className="flex flex-col justify-between gap-3 items center min-w-[300px]"
            >
              <div className="border border-gray-400 rounded-md hover:border-slate-200 hover:shadow-lg">
                <Link
                  className="hover:text-slate-200"
                  href={
                    !profile.qrcode.isBlocked
                      ? `/profile/${profile.id}`
                      : "/profile"
                  }
                >
                  <div className=" flex  flex-col min-w-[300px] justify-between items-center gap-2 p-5 rounded-md relative">
                    {profile.qrcode.suscription.status === "EXPIRED" && (
                      <div className=" absolute top-2 left-2 text-white bg-red-500    text-sm p-1 z-30  rounded-sm">
                        Expirada
                      </div>
                    )}
                    {!profile.image && (
                      <FaUserPlus
                        fontSize={100}
                        className="w-32 h-32 object-cover rounded-full mx-auto text-gray-500 "
                      />
                    )}
                    {profile.image && (
                      <Image
                        width={100}
                        height={100}
                        priority
                        src={profile.image}
                        alt="Perfil"
                        className="w-32 h-32 object-cover rounded-full mx-auto"
                      />
                    )}
                    <p className="text-lg font-medium">{`${capitalizeFirstLetter(
                      profile.firstName
                    )} ${capitalizeFirstLetter(profile.lastName)}`}</p>
                  </div>
                </Link>
              </div>
              <div className="w-full flex  flex-col justify-center items-center ">
                {profile.qrcode.isBlocked && (
                  <p className="text-sm font-medium text-red-500">
                    Este perfil está bloqueado por falta de pago
                  </p>
                )}

                {profile.emergencyContacts.length < 1 &&
                  !profile.qrcode.isBlocked && (
                    <Button
                      title="Agregar contacto de emergencia"
                      variant="success"
                      size="sm"
                      type="button"
                      href={`/profile/emergency-contacts/create?profileId=${profile.id}`}
                    />
                  )}

                {profile.qrcode.suscription.advice3 &&
                profile.qrcode.suscription.status !== "EXPIRED" ? (
                  <p className="text-sm font-bold text-black bg-yellow-500 p-1 rounded-md">
                    1 día para el vencimiento
                  </p>
                ) : profile.qrcode.suscription.advice2 ? (
                  <p className="text-sm font-bold text-black bg-yellow-500 p-1 rounded-md">
                    15 días para el vencimiento
                  </p>
                ) : profile.qrcode.suscription.advice1 ? (
                  <p className="text-sm font-bold text-black bg-yellow-500 p-1 rounded-md">
                    30 días para el vencimiento
                  </p>
                ) : null}

                {/* {profile.qrcode.company &&
                  profile.qrcode.suscription.status === "EXPIRED" && (
                    <p className=" text-white bg-red-500  rounded-md py-1 px-2 text-sm mt-3">
                      Suscripción Expirada
                    </p>
                  )} */}
                {(profile.qrcode.suscription.status === "EXPIRED" ||
                  profile.qrcode.suscription.advice1 ||
                  profile.qrcode.suscription.advice2 ||
                  profile.qrcode.suscription.advice3) &&
                  !profile.qrcode.suscription.plan.renewalByCompany && (
                    <Button
                      title="Renovar Suscripción"
                      variant="success"
                      size="sm"
                      type="button"
                      href={`/profile/qrcode/renew/?suscription=${profile.qrcode.suscription.id}`}
                    />
                  )}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
