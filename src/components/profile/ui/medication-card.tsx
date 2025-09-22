"use client";
import { Edit, Trash } from "lucide-react";
import { Medication } from "../../../lib/zod";
import { deleteMedication } from "@/actions/medication-actions";
import { redirect } from "next/navigation";
import Swal from "sweetalert2";
import { capitalizeFirstLetter } from "../../../lib/utils";

export default function MedicationCard({
  medication,
}: {
  medication: Medication;
}) {
  const onEdit = (id: string) => {
    redirect(`/profile/medications/${id}`);
  };

  const onDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Estas seguro?",
      text: "Vas a eliminar un medicamento",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      width: "350px",
      customClass: {
        popup: "w-[350px] mx-auto m-0",
      },
    });

    if (result.isConfirmed) {
      const response = await deleteMedication(id);

      if (response.error) {
        console.error("Error al eliminar el medicamento:", response.error);
        Swal.fire({
          title: "Error!",
          text: "Error al eliminar el medicamento",
          icon: "error",
          width: "350px",
          customClass: {
            popup: "w-[350px] mx-auto m-0",
          },
        });
      } else {
        Swal.fire({
          title: "Eliminado",
          text: "El medicamento fue eliminado exitosamente",
          icon: "success",
          width: "350px",
          timer: 2000,
          customClass: {
            popup: "w-[350px] mx-auto m-0",
          },
        });
        redirect(`/profile/${response.profileId}`);
      }
    }
  };

  return (
    <div
      key={medication.id}
      className="bg-gray-800 p-6 pt-4 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300 w-full gap-2"
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold text-gray-200 ">
          {capitalizeFirstLetter(medication.medicationName)}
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

      <div className="flex items-center justify-between text-gray-400">
        <span className=" font-semibold">Dosis:</span>
        <span className="text-gray-200 font-bold text-sm">
          {medication.dosage}
        </span>
      </div>

      <div className="flex items-center justify-between text-gray-400">
        <span className="font-semibold">Frecuencia:</span>
        <span className="text-gray-200 font-bold text-sm">
          {medication.frequency}
        </span>
      </div>
    </div>
  );
}
