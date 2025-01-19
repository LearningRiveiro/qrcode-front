import React from "react";

import { signOut } from "@/auth";
import Button from "../button/Button";

export const LogoutButton = () => {
  return (
    <form
      action={async (formData) => {
        "use server";
        await signOut({ redirect: true, redirectTo: "/" });
      }}
    >
      <Button type="submit" title="Sign out" variant="danger" size="full" />
    </form>
  );
};
