import { fetchProfiles } from "@/actions/profile-action";
import { getUser } from "@/actions/users-actions";

import Button from "@/components/button/Button";
import UserCard from "@/components/profile/ui/user-card";
import Image from "next/image";

import Link from "next/link";
import { redirect } from "next/navigation";
import { FaUserPlus } from "react-icons/fa6";

import React from "react";

const ProfilePage = async () => {
  const response = await getUser();
  const user = response.data;

  const profiles = await fetchProfiles();

  if (profiles.error) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col justify-start items-start gap-5 container mx-auto">
      <UserCard user={user} />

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

      <div className=" flex flex-row  justify-start items-center gap-5 w-full  flex-wrap py-2 ">
        {profiles.map(
          (profile: {
            id: string;
            firstName: string;
            lastName: string;
            image: string;
            emergencyContacts: [];
          }) => (
            <div
              key={profile.id}
              className="border border-gray-400 rounded-md hover:border-slate-200 hover:shadow-lg"
            >
              <Link
                className="hover:text-slate-200"
                href={`/profile/${profile.id}`}
              >
                <div className=" flex flex-col min-w-[300px] justify-between items-center gap-2 p-5 rounded-md">
                  {!profile.image && (
                    <FaUserPlus
                      fontSize={100}
                      className="w-32 h-32 object-cover rounded-full mx-auto text-gray-500"
                    />
                  )}
                  {profile.image && (
                    <Image
                      width={100}
                      height={100}
                      src={profile.image}
                      alt="Perfil"
                      className="w-32 h-32 object-cover rounded-full mx-auto"
                    />
                  )}
                  <p className="text-lg font-medium">{`${profile.firstName} ${profile.lastName}`}</p>
                  {profile.emergencyContacts.length === 0 ? (
                    <p className="text-sm text-white bg-green-700 hover:bg-green-500 text-bold px-2 py-1 rounded-md">
                      Agregar contacto de emergencia
                    </p>
                  ) : (
                    <p className="text-sm text-red-700 text-bold  invisible">
                      .
                    </p>
                  )}
                  {/* <p className="text-lg font-medium">{profile.lastName}</p> */}
                </div>
              </Link>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
