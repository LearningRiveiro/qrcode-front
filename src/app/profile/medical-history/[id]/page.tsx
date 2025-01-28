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
    <div>
      {/* <pre>{JSON.stringify(medicalHistory, null, 2)}</pre> */}
      <EditMedicalHistoryForm medicalHistory={medicalHistory} />
    </div>
  );
};

export default EditMedicalHistoryPage;
