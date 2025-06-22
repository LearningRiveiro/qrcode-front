import React from "react";

interface MyProfileProps {
  params: { id: string };
}

const MyProfile = async ({ params }: MyProfileProps) => {
  const { id } = await params;

  return <div>{id}</div>;
};

export default MyProfile;
