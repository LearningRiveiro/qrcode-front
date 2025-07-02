"use client";

import React from "react";
import { Edit, Trash } from "lucide-react"; // Importa los íconos de lucide-react
import { deleteReferenceDoctor } from "@/actions/reference-doctors.action";
import { redirect } from "next/navigation";
import Swal from "sweetalert2";

interface Doctor {
  id: string;
  doctorName: string;
  specialty: string;
  email?: string | undefined;
  phoneNumber: string;
}

const ReferenceDoctorCard = ({ doctor }: { doctor: Doctor }) => {
  const onEdit = async (id: string) => {
    redirect(`/profile/reference-doctors/${id}`);
  };

  const onDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Estas seguro?",
      text: "Vas a eliminar un médico de referencia",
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
      const response = await deleteReferenceDoctor(id);

      if (response.error) {
        console.error(
          "Error al eliminar el médico de referencia:",
          response.error
        );
        Swal.fire({
          title: "Error!",
          text: "Error al eliminar el médico de referencia",
          icon: "error",
          width: "350px",
          timer: 2000,
          customClass: {
            popup: "w-[350px] mx-auto m-0",
          },
        });
      } else {
        Swal.fire({
          title: "Eliminado",
          text: "El médico de referencia fue eliminado exitosamente",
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
      key={doctor.id}
      className="bg-gray-800 p-6 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300 text-sm"
    >
      <div className="flex justify-between items-center mb-5 ">
        <h3 className="text-xl font-semibold text-white ">
          {doctor.doctorName}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(doctor.id)}
            className="text-gray-400 hover:text-blue-500"
            aria-label="Edit"
            title="Editar"
          >
            <Edit size={20} />
          </button>

          <button
            onClick={() => onDelete(doctor.id)}
            className="text-gray-400 hover:text-red-500"
            aria-label="Delete"
            title="Eliminar"
          >
            <Trash size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {/* <div className="flex justify-between">
          <span className="w-48 font-medium text-gray-300">Nombre:</span>
          <span className="text-gray-400">{doctor.doctorName}</span>
        </div> */}
        <div className="flex justify-between">
          <span className="w-60 font-medium text-gray-300">Especialidad:</span>
          <span className="text-gray-400">{doctor.specialty}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium text-gray-300">Email:</span>
          <span className="text-gray-400">{doctor.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium text-gray-300">Teléfono:</span>
          <span className="text-gray-400">{doctor.phoneNumber}</span>
        </div>
      </div>
    </div>
  );
};

export default ReferenceDoctorCard;
