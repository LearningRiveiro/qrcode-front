import React from "react";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsappButtonProps {
  phone: string;
  message: string;
}

const WhatsappButton: React.FC<WhatsappButtonProps> = ({ phone, message }) => {
  const encodedMessage = encodeURIComponent(message);
  return (
    // <Button
    //   href={`https://wa.me/${phone}?text=${encodedMessage}`}
    //   variant="success"
    //   size="lg"
    //   style={{ width: "200px" }}
    // >
    //   <div className="flex items-center gap-2">
    //     <FaWhatsapp size={32} /> <span className="ml-2">{`Whatsapp`}</span>
    //   </div>
    // </Button>
    <a
      href={`https://wa.me/${phone}?text=${encodedMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-white font-bold rounded my-3 bg-green-600 hover:bg-green-700 py-3 px-6 text-lg`}
      style={{
        width: "200px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
      title="Enviar mensaje por WhatsApp"
    >
      <FaWhatsapp size={32} />
      <span className="ml-2">Whatsapp</span>
    </a>
  );
};

export default WhatsappButton;
