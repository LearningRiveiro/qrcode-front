"use client";

import React from "react";
import { TrashIcon } from "lucide-react";
import { deleteEscaneo } from "@/actions/escaneos-actions";

interface DeleteEscaneoButtonProps {
  id: string;
}

export const DeleteEscaneoButton = async ({ id }: DeleteEscaneoButtonProps) => {
  const handleClick = async () => {
    const response = await deleteEscaneo(id);

    if (response.ok) {
      console.log("Escaneo eliminado con éxito");
    }
  };
  return <TrashIcon size={20} color="red" onClick={handleClick} />;
};
