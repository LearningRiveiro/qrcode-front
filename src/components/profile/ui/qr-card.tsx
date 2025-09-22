/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef } from "react";
import html2canvas from "html2canvas";
import { capitalizeFirstLetterOfEachWord } from "@/lib/utils";

interface QrCardProps {
  firstName: string;
  lastName: string;
  documentType: string;
  documentNumber: string;
  insuranceProvider: string;
  insuranceNumber: string;
  url: string;
  age: number;
  logo: string;
}

export default function QrCard({
  firstName,
  lastName,
  documentType,
  documentNumber,
  insuranceProvider,
  insuranceNumber,
  url,
  age,
  logo,
}: QrCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (cardRef.current) {
      const images = cardRef.current.querySelectorAll("img");

      // Esperar que todas las imágenes se carguen
      await Promise.all(
        Array.from(images).map(
          (img) =>
            new Promise<void>((resolve) => {
              if (img.complete) {
                resolve();
              } else {
                img.onload = () => resolve();
                img.onerror = () => resolve();
              }
            })
        )
      );

      // Crear un canvas con bordes redondeados
      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        backgroundColor: null,
        scale: 2, // Mejor calidad
        logging: false,
      });

      // Crear un nuevo canvas para aplicar los bordes redondeados
      const roundedCanvas = document.createElement("canvas");
      roundedCanvas.width = canvas.width;
      roundedCanvas.height = canvas.height;
      const ctx = roundedCanvas.getContext("2d");

      if (ctx) {
        // Aplicar bordes redondeados
        const radius = 16 * 2; // Ajustar según el scale (16px * scale)
        ctx.beginPath();
        ctx.moveTo(radius, 0);
        ctx.lineTo(canvas.width - radius, 0);
        ctx.quadraticCurveTo(canvas.width, 0, canvas.width, radius);
        ctx.lineTo(canvas.width, canvas.height - radius);
        ctx.quadraticCurveTo(
          canvas.width,
          canvas.height,
          canvas.width - radius,
          canvas.height
        );
        ctx.lineTo(radius, canvas.height);
        ctx.quadraticCurveTo(0, canvas.height, 0, canvas.height - radius);
        ctx.lineTo(0, radius);
        ctx.quadraticCurveTo(0, 0, radius, 0);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(canvas, 0, 0);
      }

      const link = document.createElement("a");
      link.download = "tarjeta.png";
      link.href = roundedCanvas.toDataURL("image/png");
      link.click();
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Tarjeta - Añadido border-radius directamente como respaldo */}
      <div
        ref={cardRef}
        className="relative w-[325px] h-[205px] bg-white shadow-lg rounded-xl px-4 py-4 "
        style={{
          borderRadius: "12px",
          background: `
          linear-gradient(135deg, #f5f5f5 0%, #fafafa 50%, #f0f0f0 100%),
          url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIiBvcGFjaXR5PSIwLjAzIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+")
        `,
          backgroundBlendMode: "overlay",
          // border: "1px solid rgba(209, 213, 219, 0.3)",
          filter: "brightness(1.02)",
          backdropFilter: "blur(2px)", // Respaldo en estilo inline
        }}
      >
        <div className="flex justify-start">
          <img
            src={logo || "/sosvidaqr-logo.png"}
            alt="Logo"
            className="w-[150px] h-[38px]"
            crossOrigin="anonymous"
          />
        </div>
        <div className="flex justify-between items-center w-full overflow-hidden">
          <div className="flex-1">
            <p className="text-sm font-bold my-2 text-gray-600">
              {capitalizeFirstLetterOfEachWord(firstName)}{" "}
              {capitalizeFirstLetterOfEachWord(lastName)}
            </p>
            <p className="text-sm font-bold my-2 text-gray-600">{age} años</p>
            <p className="text-sm font-bold my-2 text-gray-600">
              {documentType}: {documentNumber}
            </p>
            <p className="text-sm font-bold my-2 text-gray-600">
              {capitalizeFirstLetterOfEachWord(insuranceProvider)}
              <span className="ml-2">{insuranceNumber}</span>
            </p>
          </div>

          <div className="ml-4">
            <img
              src={url}
              alt="QR"
              className="w-[90px] h-[90px]"
              crossOrigin="anonymous"
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex  justify-center items-center py-1 ">
          <p className="text-blue-800  text-xs  text-center  ">
            SosVidaQr.com.ar
          </p>
        </div>
      </div>

      <button
        onClick={handleDownload}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Descargar como imagen
      </button>
    </div>
  );
}
