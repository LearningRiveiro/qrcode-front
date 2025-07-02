"use client";

import Button from "../button/Button";

type Props = {
  url: string;
};

const QrCodeDownloadButton = ({ url }: Props) => {
  const filename = url.split("/").pop() || "qrcode.png";
  const handleDownload = async () => {
    // Modify the URL to force download from Cloudinary
    const downloadUrl = url.replace("/upload/", "/upload/fl_attachment/");

    const response = await fetch(downloadUrl);
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(blobUrl);
  };

  return (
    <Button
      onClick={handleDownload}
      title="Download QR Code"
      variant="primary"
      size="md"
    />
  );
};

export default QrCodeDownloadButton;
