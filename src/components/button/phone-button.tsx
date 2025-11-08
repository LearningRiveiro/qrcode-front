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
      className={`text-white font-bold rounded my-3 bg-secondary-blue hover:bg-cyan-700 py-3 px-6 text-lg w-full flex items-center justify-center gap-2 transition-colors duration-200 shadow-md hover:shadow-lg`}
      style={{ width: "100%" }}
      title="Llamar por teléfono"
    >
      <div className="flex items-center gap-2">
        <FaPhoneAlt size={24} /> <span>Teléfono</span>
      </div>
    </a>
  );
};

export default PhoneButton;
