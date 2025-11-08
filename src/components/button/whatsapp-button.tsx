import React from "react";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsappButtonProps {
  phone: string;
  message: string;
}

const WhatsappButton: React.FC<WhatsappButtonProps> = ({ phone, message }) => {
  const encodedMessage = encodeURIComponent(message);
  return (
    <a
      href={`https://wa.me/${phone}?text=${encodedMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-white font-bold rounded my-3 bg-accent-green hover:bg-green-700 py-3 px-6 text-lg w-full flex items-center justify-center gap-2 transition-colors duration-200 shadow-md hover:shadow-lg`}
      style={{ width: "100%" }}
      title="Enviar mensaje por WhatsApp"
    >
      <FaWhatsapp size={28} />
      <span>Whatsapp</span>
    </a>
  );
};

export default WhatsappButton;
