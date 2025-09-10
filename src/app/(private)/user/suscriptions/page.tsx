import { fetchAllQrCodesByUser } from "@/actions/suscription-actions";

import SuscriptionList from "@/components/suscriptions/SuscriptionList";
import React from "react";

const UserSuscriptionsPage = async () => {
  const qrcodes = await fetchAllQrCodesByUser();
  console.log(qrcodes);

  return (
    <div>
      {qrcodes.data.length > 0 ? (
        <SuscriptionList qrcodes={qrcodes.data} />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-10">
          <p className="text-2xl text-center text-slate-400">
            No tienes Suscripciones aún.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserSuscriptionsPage;
