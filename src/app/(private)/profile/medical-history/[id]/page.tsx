import { findMedicalHistoryById } from "@/actions/medical-history-action";
import { EditMedicalHistoryForm } from "@/components/profile/edit-medical-history-form";
import React from "react";

interface EditMedicalHistoryPageProps {
  params: { id: string };
}

const EditMedicalHistoryPage = async ({
  params,
}: EditMedicalHistoryPageProps) => {
  const { id } = await params;

  const medicalHistory = await findMedicalHistoryById(id);

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] min-w-screen justify-center items-center">
      <EditMedicalHistoryForm medicalHistory={medicalHistory} />
    </div>
  );
};

export default EditMedicalHistoryPage;
