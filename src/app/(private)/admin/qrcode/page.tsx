import { QrCodeForm } from "@/components/qrcodes/QrCodeForm";
import React from "react";

const QrCodePage = () => {
  return (
    <div className="flex  w-7/8 min-h-custom justify-center p-4 items-center ">
      <QrCodeForm />
    </div>
  );
};

export default QrCodePage;
