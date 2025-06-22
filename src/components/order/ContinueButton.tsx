"use client";

import { useState } from "react";
//import { Wallet } from "@mercadopago/sdk-react";

import Button from "../button/Button";
import { createPreference } from "@/actions/order-action";
import { redirect } from "next/navigation";

// interface Props {
//   orderId: string;
// }

interface Props {
  orderId: string;
}

const ContinueButton = ({ orderId }: Props) => {
  const [isLoading, setisLoading] = useState(false);

  const handleBuy = async () => {
    setisLoading(true);
    const url = await createPreference(orderId);

    setisLoading(false);

    redirect(url);
  };

  return (
    <>
      <Button
        type="button"
        variant="primary"
        onClick={handleBuy}
        className="w-full"
        disabled={isLoading}
      >
        {isLoading ? "Continuando" : "Continuar"}
      </Button>

      {/* {buttonUrl && (
        <Button
          title="Pagar con Mercado Pago"
          variant="secondary"
          size="full"
          href={buttonUrl}
        />
      )} */}

      {/* {preferenceId && <Wallet initialization={{ preferenceId }} />} */}
    </>
  );
};

export default ContinueButton;
