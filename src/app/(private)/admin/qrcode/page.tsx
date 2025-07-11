import { getDistinctGroups } from "@/actions/qrcode-actions";
import Button from "@/components/button/Button";
import QrCodeDisplay from "@/components/qrcodes/QrCodeDisplay";

import React from "react";

const QrCodeList = async () => {
  const distinctGroups = await getDistinctGroups();

  console.log(distinctGroups);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 bg-gray-800 text-white">
      <div className="flex justify-end  mb-4 container mx-auto">
        <Button
          title="Generar Qrs"
          variant="primary"
          size="md"
          href="/admin/qrcode/create"
          //className="text-gray-400 hover:text-blue-500"
          // className="text-gray-400 hover:text-blue-500"/node_modules
        />
      </div>

      <QrCodeDisplay distinctGroups={distinctGroups} />
    </div>
  );
};

export default QrCodeList;
