import { fetchAllQrCodesByUser } from "@/actions/suscription-actions";
import SuscriptionList from "@/components/suscriptions/SuscriptionList";
import React from "react";

const UserSuscriptionsPage = async () => {
  const qrcodes = await fetchAllQrCodesByUser();

  return (
    <div className="w-full min-h-[calc(100vh-130px)] p-4 flex flex-col items-center justify-start bg-background text-foreground transition-colors duration-300">
      {qrcodes.data.length > 0 ? (
        <SuscriptionList qrcodes={qrcodes.data} />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-6">
          <p className="text-2xl text-muted-foreground">
            No tienes suscripciones aún.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserSuscriptionsPage;
