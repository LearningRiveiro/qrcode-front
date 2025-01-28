import { UpdateMedicalHistoryType } from "@/lib/zod";
import React from "react";

const MedicalHistoryCard = ({
  medicalHistory,
}: {
  medicalHistory: UpdateMedicalHistoryType;
}) => {
  return (
    <div className="ml-5 text-sm space-y-3 my-5">
      <div className="flex items-center text-gray-400">
        <span className="w-48 md:w-60 font-semibold">Alergias:</span>
        <span className="text-gray-200 font-bold">
          {medicalHistory.allergies || "No especificado"}
        </span>
      </div>

      <div className="flex items-center text-gray-400">
        <span className="w-48 md:w-60 font-semibold">Grupo y Factor:</span>
        <span className="text-gray-200 font-bold">
          {medicalHistory.bloodType || "No especificado"}
        </span>
      </div>

      <div className="flex items-center text-gray-400">
        <span className="w-48 md:w-60 font-semibold">Cirugías:</span>
        <span className="text-gray-200 font-bold">
          {medicalHistory.surgeries || "No especificado"}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-start text-gray-400">
        <span className="w-48 md:w-60 font-semibold">Patologías:</span>
        <span className="text-gray-200 font-bold w-full mt-2 sm:mt-0 sm:w-[75%]">
          {medicalHistory.medicalConditions || "No especificado"}
        </span>
      </div>
    </div>
  );
};

export default MedicalHistoryCard;
