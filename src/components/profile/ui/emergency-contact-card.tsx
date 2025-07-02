"use client";

import React from "react";

import { Edit, Trash } from "lucide-react"; // Importa los íconos de lucide-react
import { deleteEmergencyContact } from "@/actions/emergency-contact-action";
import { redirect } from "next/navigation";
import Swal from "sweetalert2";

interface Contact {
  id: string;
  contactName: string;
  relationship: string;
  areaCode: string;
  phoneNumber: string;
  primary: boolean;
}

const EmergencyContactCard = ({ contact }: { contact: Contact }) => {
  const onEdit = (id: string) => {
    redirect(`/profile/emergency-contacts/${id}`);
  };

  const onDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Estas seguro?",
      text: "Vas a eliminar un contacto de emergencia",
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
      const response = await deleteEmergencyContact(id);

      if (response.error) {
        console.error(
          "Error al eliminar el contacto de emergencia",
          response.error
        );
        Swal.fire({
          title: "Error!",
          text: "Error al eliminar el contacto de emergencia",
          icon: "error",
        });
      } else {
        Swal.fire({
          title: "Eliminado",
          text: "El contacto de emergencia fue eliminado exitosamente",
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
      key={contact.id}
      className={`bg-gray-800 p-6 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300 ${
        contact.primary ? "border border-blue-500" : "border border-gray-200"
      } `}
    >
      <div className="flex justify-between items-center mb-5 ">
        <h3 className="text-xl font-semibold text-white ">
          {contact.contactName}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(contact.id)}
            className="text-gray-400 hover:text-blue-500"
            aria-label="Edit"
            title="Editar"
          >
            <Edit size={20} />
          </button>

          <button
            onClick={() => onDelete(contact.id)}
            className="text-gray-400 hover:text-red-500"
            aria-label="Delete"
            title="Eliminar"
          >
            <Trash size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="w-60 font-medium text-gray-300">Relación:</span>
          <span className="text-gray-400">{contact.relationship}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium text-gray-300">Teléfono:</span>
          <span className="text-gray-400">
            {`${contact.areaCode} ${contact.phoneNumber}`}
          </span>
        </div>
        <div className="flex justify-between ">
          <span className="font-medium text-gray-300">Prioridad:</span>
          <span className="text-gray-400">{contact.primary ? "Si" : "No"}</span>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContactCard;
