import { findEmergencyContactById } from "@/actions/emergency-contact-action";
import { EditEmergencyContactForm } from "@/components/profile/edit-emergency-contact-form";

import React from "react";

interface ProfilePageProps {
  params: { id: string };
}

const EditEmergencyContactsPage = async ({ params }: ProfilePageProps) => {
  const { id } = await params;

  const response = await findEmergencyContactById(id);

  if (response.error) {
    console.log(response.error);
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 min-h-screen">
        <h1 className="text-3xl font-bold">Error</h1>

        <h3 className="text-lg font-medium">{response.message}</h3>
      </div>
    );
  }

  const contact = response;

  return (
    <div>
      <EditEmergencyContactForm contact={contact} />
    </div>
  );
};

export default EditEmergencyContactsPage;
