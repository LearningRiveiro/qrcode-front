import { fetchProfiles } from "@/actions/profile-action";
import { getUser } from "@/actions/users-actions";

import Button from "@/components/button/Button";
import UserCard from "@/components/profile/ui/user-card";

import Link from "next/link";
import { redirect } from "next/navigation";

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

      <h1 className="text-3xl font-bold">Profile</h1>

      <Button
        title="Create Profile"
        variant="primary"
        size="md"
        href="/profile/create"
      />

      {profiles.length === 0 && (
        <div className="text-center">
          <p className="text-lg font-medium">No tenes aun ningun perfil</p>
          <Button
            title="Create Profile"
            variant="primary"
            size="lg"
            href="/profile/create"
          />
        </div>
      )}

      <div className=" flex flex-row  justify-start items-center gap-5 w-full  flex-wrap py-2 ">
        {profiles.map(
          (profile: { id: string; firstName: string; lastName: string }) => (
            <div
              key={profile.id}
              className="border border-gray-400 rounded-md hover:border-slate-200 hover:shadow-lg"
            >
              <Link
                className="hover:text-slate-200"
                href={`/profile/${profile.id}`}
              >
                <div className=" flex flex-row justify-between items-center gap-2 p-5 rounded-md">
                  <p className="text-lg font-medium">{`${profile.firstName} ${profile.lastName}`}</p>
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
