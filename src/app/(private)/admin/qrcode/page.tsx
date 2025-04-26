import { QrCodeForm } from "@/components/qrcodes/QrCodeForm";
import React from "react";

const QrCodePage = () => {
  return (
    <div className="flex flex-col w-full min-h-custom justify-start p-4 items-center">
      <QrCodeForm />
    </div>
  );
};

export default QrCodePage;
