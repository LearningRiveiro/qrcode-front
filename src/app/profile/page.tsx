import { fetchProfiles } from "@/actions/profile-action";
import Button from "@/components/button/Button";

import React from "react";

const ProfilePage = async () => {
  const response = await fetchProfiles();

  if (response.error) {
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 min-h-screen">
        <h1 className="text-3xl font-bold">Error</h1>

        <h3 className="text-lg font-medium">{response.error}</h3>

        <Button title="Login" variant="primary" size="lg" href="/login" />
      </div>
    );
  }

  const profiles = response;

  return (
    <div className="p-5 flex flex-col justify-center items-center gap-5">
      <h1 className="text-3xl font-bold">Profile</h1>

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

      <div>
        <pre>{JSON.stringify(profiles, null, 2)}</pre>
      </div>
    </div>
  );
};

export default ProfilePage;
