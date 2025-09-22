"use client";

import React from "react";

import GeoMap from "../geoMap/GeoMap";
import { Escaneo } from "@/lib/zod";
import Swal from "sweetalert2";
import { deleteEscaneo } from "@/actions/escaneos-actions";
import { redirect } from "next/navigation";
import { Trash } from "lucide-react";

const EscaneosCard = ({ escaneo }: { escaneo: Escaneo }) => {
  const coordinates: [number, number] = [
    Number(escaneo.coordinates[0]),
    Number(escaneo.coordinates[1]),
  ];

  const onDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Estas seguro?",
      text: "Vas a eliminar un escaneo",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      const response = await deleteEscaneo(id);

      if (response.error) {
        console.error("Error al eliminar el escaneo", response.error);
        Swal.fire({
          title: "Error!",
          text: "Error al eliminar el escaneo",
          icon: "error",
        });
      } else {
        Swal.fire({
          title: "Eliminado",
          text: "El escaneo fue eliminado exitosamente",
          icon: "success",
          width: "350px",
          timer: 2000,
          customClass: {
            popup: "w-[350px] mx-auto m-0",
          },
        });

        redirect(`/profile/${escaneo.profileId}`);
      }
    }
  };
  return (
    <div key={escaneo.id} className="flex flex-col mb-2 p-5">
      <div className="flex flex-col md:border border-slate-500 rounded-md p-2 items-center">
        <div className="flex justify-between w-full mb- px-2">
          <span className="mr-5">
            {new Date(escaneo.createdAt).toLocaleString("es-ES")}
          </span>
          {/* <span>{coordinates.toString()}</span> */}
          <span>
            {/* <DeleteEscaneoButton id={escaneo.id} /> */}
            <button
              onClick={() => onDelete(escaneo.id)}
              className="text-gray-400 hover:text-red-500"
              aria-label="Delete"
              title="Eliminar"
            >
              <Trash size={20} />
            </button>
          </span>
        </div>
        <div className="p-2">
          <GeoMap coordinates={coordinates} /> {/* Mapa */}
        </div>
      </div>
    </div>
  );
};

export default EscaneosCard;
