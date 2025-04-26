import { findMedicationById } from "@/actions/medication-actions";
import { EditMedicationForm } from "@/components/profile/edit-medication-form";
import React from "react";

interface EditMedicationsPageProps {
  params: { id: string };
}

const EditMedicationsPage = async ({ params }: EditMedicationsPageProps) => {
  const { id } = await params;

  const response = await findMedicationById(id);

  if (response.error) {
    console.error(response.error);
    return (
      <div className="p-5 flex flex-col justify-center items-center gap-5 min-h-screen">
        <h1 className="text-3xl font-bold">Error</h1>

        <h3 className="text-lg font-medium">{response.message}</h3>
      </div>
    );
  }

  const medication = response;

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] min-w-screen justify-center items-center">
      <EditMedicationForm medication={medication} />
    </div>
  );
};

export default EditMedicationsPage;
