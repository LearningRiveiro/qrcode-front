"use client";

import React from "react";

import { Edit, Trash } from "lucide-react"; // Importa los íconos de lucide-react
import { deleteEmergencyContactAction } from "@/actions/emergency-contact-action";
import { redirect } from "next/navigation";

interface Contact {
  id: string;
  contactName: string;
  relationship: string;
  phoneNumber: string;
  primary: boolean;
}

const EmergencyContactCard = ({ contact }: { contact: Contact }) => {
  const onEdit = (id: string) => {
    console.log("onEdit", id);
  };

  const onDelete = async (id: string) => {
    const response = await deleteEmergencyContactAction(id);
    if (response.error) {
      console.log(response.error);
    } else {
      redirect(`/profile/${response.profileId}`);
      console.log("Se ha eliminado el contacto de emergencia");
    }
  };

  return (
    <div
      key={contact.id}
      className={`bg-gray-800 p-6 rounded-lg shadow-lg shadow-black max-w-sm mx-auto transform hover:scale-105 transition-transform duration-300 ${
        contact.primary ? "border border-green-500" : "border-gray-800"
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
        {/* <div className="flex justify-between text-sm">
          <span className="w-36 font-medium text-gray-300">Nombre:</span>
          <span className="text-gray-400">{contact.contactName}</span>
        </div> */}
        <div className="flex justify-between">
          <span className="w-60 font-medium text-gray-300">Relación:</span>
          <span className="text-gray-400">{contact.relationship}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium text-gray-300">Teléfono:</span>
          <span className="text-gray-400">{contact.phoneNumber}</span>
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
