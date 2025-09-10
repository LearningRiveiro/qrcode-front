"use client"; // Make this a client-side component
import Image from "next/image";
import React, { useEffect, useState } from "react";
import JSZip from "jszip"; // Importar la librería JSZip
import { saveAs } from "file-saver";
import {
  Download,
  Printer,
  Sheet,
  Store,
  ThumbsDown,
  ThumbsUp,
  CircleSlash2,
} from "lucide-react";
import Button from "../button/Button";
import moment from "moment";
import {
  createQrExcel,
  getQrCodesByGroup,
  updateQrCodesByGroupId,
} from "@/actions/qrcode-actions";
import { sleep } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface QrCode {
  code: string;
  group: string;
  url: string | null;
  activatedAt: Date | null;
  isActive: boolean;
  company?: { name: string };
  toPrint?: string | null;
  toStock?: string | null;
  isBlocked?: boolean;
}

interface DistinctGroup {
  group: string;
  createdAt: Date;
  company: {
    name: string;
  };
  product: {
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
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const router = useRouter();

  const fetchQrs = async (groupId: string) => {
    const qrs = await getQrCodesByGroup(groupId);
    setFilteredQrs(qrs);
  };

  useEffect(() => {
    if (selectedGroup) {
      fetchQrs(selectedGroup);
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

  const handleBlocked = async () => {
    await updateQrCodesByGroupId(selectedGroup!, {
      isBlocked: filteredQrs[0]!.isBlocked ? false : true,
    });
    await fetchQrs(selectedGroup!);
  };

  const handleToPrint = async () => {
    const response = await updateQrCodesByGroupId(selectedGroup!, {
      toPrint: new Date(),
    });

    if (response.error) {
      setError(response.error!);
      sleep(3000).then(() => {
        setError(null);
        router.refresh();
      });
      return;
    }

    setSuccessMessage(response.message);
    sleep(3000).then(() => {
      setSuccessMessage(null);
      router.refresh();
    });
  };

  const handleToStock = async () => {
    const response = await updateQrCodesByGroupId(selectedGroup!, {
      toStock: new Date(),
    });

    if (response.error) {
      setError(response.error!);

      sleep(3000).then(() => {
        setError(null);
        router.refresh();
      });

      return;
    }

    setSuccessMessage(response.message);
    sleep(3000).then(() => {
      setSuccessMessage(null);
      //router.refresh();
    });
  };

  // Filter QR codes based on the selected group

  return (
    <div>
      <h1 className="text-center text-3xl mb-5 font-bold">Lista de QRs</h1>

      {/* Dropdown to select distinct group */}
      <div className="flex justify-center flex-wrap gap-10 mb-4">
        <select
          value={selectedGroup || ""}
          onChange={handleGroupChange}
          className=" p-2 border  bg-black text-white rounded-md"
        >
          <option value="">All Groups</option>
          {distinctGroups.map((group, index) => {
            const createdAt = moment(group.createdAt).format(
              "DD/MM/YYYY - hh:mm:ss"
            );
            // Agregar formato de fecha
            const texto = group.company?.name
              ? `${group.company.name} - ${createdAt} - ${group.group}`
              : `${group.product?.name} - ${createdAt} - ${group.group}`;

            return (
              <option key={index} value={group.group}>
                {texto}
              </option>
            );
          })}
        </select>

        {selectedGroup && filteredQrs.length > 0 && (
          <div className="flex gap-2">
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
            >
              <Sheet size={20} color="white" />
            </Button>
            <Button
              type="button"
              title="enviar a imprimir"
              onClick={handleToPrint}
              //disabled={hasToPrint}
              variant="primary"
              size="sm"
            >
              <Printer size={20} color="white" />
            </Button>
            <Button
              type="button"
              title="ingresar a stock"
              onClick={handleToStock}
              //disabled={hasToStock}
              variant="primary"
              size="sm"
            >
              <Store size={20} color="white" />
            </Button>
            <Button
              type="button"
              title={filteredQrs[0]?.isBlocked ? "desbloquear" : "bloquear"}
              onClick={handleBlocked}
              variant="primary"
              size="sm"
            >
              {filteredQrs[0]?.isBlocked ? (
                <ThumbsUp size={20} color="white" />
              ) : (
                <ThumbsDown size={20} color="red" />
              )}
            </Button>
          </div>
        )}
      </div>

      {error && (
        <p className=" text-center p-2 rounded border border-red-600 text-red-600">
          {error}
        </p>
      )}
      {successMessage && (
        <p className=" text-center p-2 rounded border border-green-600 text-green-600">
          {successMessage}
        </p>
      )}

      {/* Display filtered QR codes */}
      {!error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 w-full gap-4 p-4">
          {filteredQrs.length > 0 &&
            filteredQrs.map((qr) => (
              <div
                key={qr.code}
                className="flex flex-col items-center justify-center"
              >
                <Image src={qr.url!} alt={qr.code} width={180} height={180} />
                {/* {qr.toPrint && <p>{qr.toPrint.getDay()}</p>} */}
                <p className="text-center text-sm">{qr.toPrint}</p>
                <p className="text-center text-sm">{qr.toStock}</p>

                <div className="flex justify-center items-center w-[180px]  text-white mt-2">
                  {qr.isBlocked && <CircleSlash2 size={18} color="red" />}
                </div>

                <div
                  className={`flex justify-center items-center w-[180px] py-2 ${
                    qr.isActive ? "text-green-500" : "text-red-500"
                  }`}
                >
                  <div>
                    <p>{qr.code}</p>
                    <p className="text-xs text-white text-center">{qr.group}</p>
                  </div>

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
