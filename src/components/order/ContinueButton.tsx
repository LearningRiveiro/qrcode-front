// "use client";

// import { useState } from "react";
// //import { Wallet } from "@mercadopago/sdk-react";

// import Button from "../button/Button";
// import { createPreference } from "@/actions/order-action";
// import { redirect } from "next/navigation";

// // interface Props {
// //   orderId: string;
// // }

// interface Props {
//   orderId: string;
// }

// const ContinueButton = ({ orderId }: Props) => {
//   const [isLoading, setisLoading] = useState(false);

//   const handleBuy = async () => {
//     setisLoading(true);
//     const url = await createPreference(orderId);

//     setisLoading(false);

//     redirect(url);
//   };

//   return (
//     <>
//       <Button
//         type="button"
//         variant="primary"
//         onClick={handleBuy}
//         className="w-full"
//         disabled={isLoading}
//       >
//         {isLoading ? "Pagando..." : "Pagar"}
//       </Button>

//       {/* {buttonUrl && (
//         <Button
//           title="Pagar con Mercado Pago"
//           variant="secondary"
//           size="full"
//           href={buttonUrl}
//         />
//       )} */}

//       {/* {preferenceId && <Wallet initialization={{ preferenceId }} />} */}
//     </>
//   );
// };

// export default ContinueButton;

"use client";

import { useEffect, useState } from "react";
import Button from "../button/Button";
import { createPreference, getOrderById } from "@/actions/order-action";
import { Order } from "@/lib/interfaces/nuevo";

interface Props {
  orderId: string;
}

const ContinueButton = ({ orderId }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await getOrderById(orderId);

        if (response.ok) {
          setOrder(response.order); // o response.order según cómo lo devuelvas
        } else {
          console.error("Error fetching order:", response.error);
        }
      } catch (error) {
        console.error("Error fetching order:", error);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId, paymentUrl]);

  const handleBuy = async () => {
    setIsLoading(true);
    const data = await createPreference(orderId);
    setPaymentUrl(data || null);
    setIsLoading(false);
  };

  if (order?.payment?.paymentUrl) {
    return (
      <Button
        href={order?.payment?.paymentUrl || ""}
        target="_blank"
        rel="noopener noreferrer"
        type="button"
        variant="success"
        className="w-full"
      >
        Pagar
      </Button>
    );
  }

  return (
    <>
      {!paymentUrl ? (
        <Button
          type="button"
          variant="primary"
          onClick={handleBuy}
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? "Preparando..." : "Generar Orden de Pago"}
        </Button>
      ) : (
        <a href={paymentUrl} target="_blank" rel="noopener noreferrer">
          <Button type="button" variant="success" className="w-full">
            Pagar
          </Button>
        </a>
      )}
    </>
  );
};

export default ContinueButton;
