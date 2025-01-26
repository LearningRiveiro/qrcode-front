import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

interface PhoneButtonProps {
  phone: string;
}

const PhoneButton: React.FC<PhoneButtonProps> = ({ phone }) => {
  return (
    <a
      href={`tel:${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-white font-bold rounded my-3 bg-gray-600 hover:bg-gray-700 py-3 px-6 text-lg`}
      style={{
        width: "200px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
      title="Llamar por teléfono"
    >
      <div className="flex items-center gap-2">
        <FaPhoneAlt size={28} /> <span className="ml-2">{`Teléfono`}</span>
      </div>
    </a>
  );
};

export default PhoneButton;
