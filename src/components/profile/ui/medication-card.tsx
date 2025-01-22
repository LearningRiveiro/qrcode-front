"use client";
import { Edit, Trash } from "lucide-react";
import { Medication } from "../../../lib/zod";

export default function MedicationCard({
  medication,
}: {
  medication: Medication;
}) {
  const onEdit = (id: string) => {
    console.log("onMedicationEdit", id);
  };

  const onDelete = (id: string) => {
    console.log("onMedicationDelete", id);
  };
  return (
    <div
      key={medication.id}
      className="ml-5 text-sm space-y-3 my-5 flex flex-col bg-gray-800 p-5 rounded-lg shadow-md"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-200">
          {medication.medicationName}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(medication.id)}
            className="text-gray-400 hover:text-blue-500"
            aria-label="Edit"
            title="Editar"
          >
            <Edit size={20} />
          </button>

          <button
            onClick={() => onDelete(medication.id)}
            className="text-gray-400 hover:text-red-500"
            aria-label="Delete"
            title="Eliminar"
          >
            <Trash size={20} />
          </button>
        </div>
      </div>

      <div className="flex items-center text-gray-400">
        <span className="w-48 md:w-60 font-semibold">Dosis:</span>
        <span className="text-gray-200 font-bold">{medication.dosage}</span>
      </div>

      <div className="flex items-center text-gray-400">
        <span className="w-48 md:w-60 font-semibold">Frecuencia:</span>
        <span className="text-gray-200 font-bold">{medication.frequency}</span>
      </div>
    </div>
  );
}
