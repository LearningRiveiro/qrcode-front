// src/components/pets/GeolocationHandler.tsx
"use client";

import { useEffect, useState } from "react";
import { createEscaneo } from "@/actions/escaneos-actions";

type GeolocationHandlerProps = {
  profileId: string;
};

const GeolocationHandler = ({ profileId }: GeolocationHandlerProps) => {
  const [loading, setLoading] = useState(false);
  const [coordinates, setCoordinates] = useState<[number, number] | null>(null);

  useEffect(() => {
    // Verificar si la geolocalización está soportada
    if ("geolocation" in navigator) {
      // Solicitar la ubicación del usuario
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoordinates([latitude, longitude]);
        },
        (error) => {
          console.error("Error obteniendo la geolocalización:", error.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );
    } else {
      console.error("Geolocalización no soportada en este navegador.");
    }
  }, []); // Solo se ejecuta al montar el componente

  useEffect(() => {
    const registerGeolocation = async () => {
      if (coordinates) {
        setLoading(true);
        try {
          await createEscaneo(profileId, coordinates);
          console.log("Geolocalización guardada exitosamente.");
        } catch (error) {
          console.error("Error guardando la geolocalización:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    registerGeolocation(); // Registrar geolocalización una vez que las coordenadas estén disponibles
  }, [coordinates, profileId]); // Ejecutar cuando las coordenadas cambien

  return loading ? <p>Loading</p> : null;

  // No necesitas renderizar nada aquí
};

export default GeolocationHandler;
