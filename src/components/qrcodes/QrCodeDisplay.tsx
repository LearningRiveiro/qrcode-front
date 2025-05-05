"use client"; // Make this a client-side component
import Image from "next/image";
import React, { useEffect, useState } from "react";
import JSZip from "jszip"; // Importar la librería JSZip
import { saveAs } from "file-saver";
import { Download, Sheet } from "lucide-react";
import Button from "../button/Button";
import moment from "moment";
import { createQrExcel, getQrCodesByGroup } from "@/actions/qrcode-actions";

interface QrCode {
  code: string;
  group: string;
  url: string | null;
  activatedAt: Date | null;
  isActive: boolean;
  company?: { name: string };
}

interface DistinctGroup {
  group: string;
  createdAt: Date;
  company: {
    name: string;
  };
}

interface QrCodeDisplayProps {
  distinctGroups: DistinctGroup[]; // List of distinct groups
}

// Define the props to receive from the server-side component
const QrCodeDisplay: React.FC<QrCodeDisplayProps> = ({ distinctGroups }) => {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [filteredQrs, setFilteredQrs] = useState<QrCode[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQrs = async () => {
      const qrs = await getQrCodesByGroup(selectedGroup || "");
      console.log(selectedGroup);
      setFilteredQrs(qrs);
    };
    if (selectedGroup) {
      fetchQrs();
    }
  }, [selectedGroup]);

  // Function to handle group selection change
  const handleGroupChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedGroup(event.target.value);
  };
  // Función para generar y descargar el ZIP
  const handleDownloadZip = async () => {
    const zip = new JSZip();

    // Añadir cada imagen al archivo ZIP
    for (const qr of filteredQrs) {
      if (qr.url) {
        const imageUrl = qr.url;
        const response = await fetch(imageUrl);
        const blob = await response.blob();

        // Añadir la imagen al ZIP, usando el código como nombre del archivo
        zip.file(`${qr.code}.png`, blob);
      }
    }

    // Generar el archivo ZIP y descargarlo
    zip.generateAsync({ type: "blob" }).then((content) => {
      saveAs(content, `qr_codes_${selectedGroup}.zip`); // Nombre del archivo ZIP
    });
  };

  const handleCreateExcel = async () => {
    const response = await createQrExcel(selectedGroup!);

    if (response.error) {
      setError(response.message!);
      return;
    }
    // // Ya lo

    const blob = await response.data!.blob();

    //👉 Crear un enlace temporal y forzar la descarga
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${selectedGroup}.xlsx`); // Nombre del archivo
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Limpieza
    window.URL.revokeObjectURL(url);
  };

  // Filter QR codes based on the selected group

  return (
    // <div>
    //   <h1>Lista de QRs</h1>
    //   {JSON.stringify(qrs, null, 2)}
    // </div>
    <div>
      <h1 className="text-center text-3xl mb-5 font-bold">Lista de QRs</h1>

      {/* Dropdown to select distinct group */}
      <div className="flex justify-between mb-4">
        <select
          value={selectedGroup || ""}
          onChange={handleGroupChange}
          className="ml-5 p-2 border  bg-black text-white rounded-md"
        >
          <option value="">All Groups</option>
          {distinctGroups.map((group, index) => {
            const createdAt = moment(group.createdAt).format(
              "DD/MM/YYYY - hh:mm:ss"
            );
            // Agregar formato de fecha
            const texto = group.company?.name
              ? `${group.group} - ${group.company.name} - ${createdAt}`
              : `${group.group} - ${createdAt}`;

            return (
              <option key={index} value={group.group}>
                {texto}
              </option>
            );
          })}
        </select>

        {selectedGroup && filteredQrs.length > 0 && (
          <div>
            <Button
              type="button"
              title="Descargar ZIP"
              onClick={handleDownloadZip}
              variant="primary"
              size="sm"
            >
              <Download size={20} />
            </Button>
            <Button
              type="button"
              title="Descargar Excel"
              onClick={handleCreateExcel}
              variant="primary"
              size="sm"
              className="ml-2"
            >
              <Sheet size={20} color="white" />
            </Button>
          </div>
        )}
      </div>

      {error && (
        <p className=" text-center p-2 rounded border border-red-600 text-red-600">
          {error}
        </p>
      )}

      {/* Display filtered QR codes */}
      {!error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 w-full gap-4 p-4">
          {filteredQrs.length > 0 &&
            filteredQrs.map((qr) => (
              <div
                key={qr.code}
                className="flex flex-col items-center justify-center"
              >
                <Image src={qr.url!} alt={qr.code} width={180} height={180} />

                <div
                  className={`flex justify-center items-center w-[180px] py-2 ${
                    qr.isActive ? "text-green-500" : "text-red-500"
                  }`}
                >
                  <div>{qr.code}</div>
                  {/* {qr.isActive && <div className="text-green-500">active</div>} */}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default QrCodeDisplay;
