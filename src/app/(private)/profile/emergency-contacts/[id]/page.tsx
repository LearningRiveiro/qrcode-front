import { fetchActiveCountries } from "@/actions/countries-actions";
import { findEmergencyContactById } from "@/actions/emergency-contact-action";
import { EditEmergencyContactForm } from "@/components/profile/edit-emergency-contact-form";

import React from "react";

interface ProfilePageProps {
  params: { id: string };
}

const EditEmergencyContactsPage = async ({ params }: ProfilePageProps) => {
  const { id } = await params;

  const response = await findEmergencyContactById(id);

  const countries = await fetchActiveCountries();

  if (response.error) {
    console.error(response.error);
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 w-full h-full 
                      bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <h1 className="text-3xl font-bold">Error</h1>
        <h3 className="text-lg font-medium">{response.message}</h3>
      </div>
    );
  }

  const contact = response;

  return (
    <div className="min-h-screen flex flex-col w-full h-full justify-center items-center 
                    bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-5">
      <EditEmergencyContactForm contact={contact} countries={countries} />
    </div>
  );
};

export default EditEmergencyContactsPage;
