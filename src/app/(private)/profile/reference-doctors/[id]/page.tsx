import { findReferenceDoctorById } from "@/actions/reference-doctors.action";
import { EditReferenceDoctorForm } from "@/components/profile/edit-reference-doctors-form";

import React from "react";

interface ProfilePageProps {
  params: { id: string };
}

const EditReferenceDoctorPage = async ({ params }: ProfilePageProps) => {
  const { id } = await params;

  const response = await findReferenceDoctorById(id);

  if (response.error) {
    console.error(response.error);
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 min-h-screen">
        <h1 className="text-3xl font-bold">Error</h1>

        <h3 className="text-lg font-medium">{response.message}</h3>
      </div>
    );
  }

  const doctor = response;

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] min-w-screen justify-center items-center">
      <EditReferenceDoctorForm doctor={doctor} />
    </div>
  );
};

export default EditReferenceDoctorPage;
