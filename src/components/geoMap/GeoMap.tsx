import React from "react";

interface GeoMapProps {
  coordinates: [number, number]; // Asume que las coordenadas son [lat, lng]
}

const GeoMap: React.FC<GeoMapProps> = ({ coordinates }) => {
  const [lat, lng] = coordinates;

  return (
    <div className="w-full h-64">
      <iframe
        src={`https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default GeoMap;
