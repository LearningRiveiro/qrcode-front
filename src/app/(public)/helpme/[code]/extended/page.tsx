"use client";

import { TokenForm } from "@/components/profile/token-form";

import { useParams } from "next/navigation";
import React from "react";

const ProfileExtended = () => {
  const { code } = useParams();
  return (
    <div className="flex flex-col justify-center items-center bg-background text-foreground w-full min-h-screen p-5">
      <TokenForm code={code!.toString()} />
    </div>
  );
};

export default ProfileExtended;
