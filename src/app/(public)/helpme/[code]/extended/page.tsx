"use client";

import { TokenForm } from "@/components/profile/token-form";

import { useParams } from "next/navigation";
import React from "react";

const ProfileExtended = () => {
  const { code } = useParams();
  return (
    <div>
      <TokenForm code={code!.toString()} />
    </div>
  );
};

export default ProfileExtended;
