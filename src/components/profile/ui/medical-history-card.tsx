import { UpdateMedicalHistoryType } from "@/lib/zod";
import React from "react";

const MedicalHistoryCard = ({
  medicalHistory,
}: {
  medicalHistory: UpdateMedicalHistoryType;
}) => {
  return (
    <div className="ml-5 text-sm space-y-3 my-5">
      <div className="flex items-start text-gray-200">
        <span className=" font-bold underline mr-2">Grupo y Factor:</span>
        <span className="text-gray-400 font-semibold ">
          {medicalHistory.bloodType || "No especificado"}
        </span>
      </div>
      <div className="flex flex-col  items-start text-gray-200">
        <p className="font-bold mb-1 underline">Alergias:</p>
        <p className="text-gray-400 font-semibold w-full mt-2 pr-5  text-justify">
          {medicalHistory.allergies || "No especificado"}
        </p>
      </div>

      <div className="flex flex-col  items-start text-gray-200">
        <p className="font-bold mb-1 underline">Cirugías:</p>
        <p className="text-gray-400 font-semibold w-full mt-2 pr-5  text-justify">
          {medicalHistory.surgeries || "No especificado"}
        </p>
      </div>

      <div className="flex flex-col  items-start text-gray-200">
        <p className="font-bold mb-1 underline">Patologías:</p>
        <p className="text-gray-400 font-semibold w-full mt-2 pr-5  text-justify">
          {medicalHistory.medicalConditions || "No especificado"}
        </p>
      </div>
    </div>
  );
};

export default MedicalHistoryCard;
