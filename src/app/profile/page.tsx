import { fetchProfiles } from "@/actions/profile-action";
import React from "react";

const ProfilePage = async () => {
  const profiles = await fetchProfiles();

  return (
    <div>
      <h1>Profile</h1>
      <p>Esta es una pagina que tenes que estar logueado para ver</p>
      <pre>{JSON.stringify(profiles, null, 2)}</pre>
    </div>
  );
};

export default ProfilePage;
