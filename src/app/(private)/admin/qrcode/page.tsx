import { getDistinctGroups, getQrCodes } from "@/actions/qrcode-actions";
import Button from "@/components/button/Button";
import QrCodeDisplay from "@/components/qrcodes/QrCodeDisplay";

import React from "react";

const QrCodeList = async () => {
  // Fetch all QRs
  const qrs = await getQrCodes();

  const distinctGroups = await getDistinctGroups();

  return (
    <div>
      <Button
        title="Generar Qrs"
        variant="primary"
        size="md"
        href="/admin/qrcode/create"
        className="text-gray-400 hover:text-blue-500"
        // className="text-gray-400 hover:text-blue-500"/node_modules
      />
      <QrCodeDisplay qrs={qrs} distinctGroups={distinctGroups} />
    </div>
  );
};

export default QrCodeList;
