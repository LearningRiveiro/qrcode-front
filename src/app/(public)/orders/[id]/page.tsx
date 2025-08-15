// // import { getOrderById } from "@/actions/order-actions";
// // import React from "react";
// // import { clsx } from "clsx";
// // import { redirect } from "next/navigation";
// // import { currencyFormat } from "@/lib/utils";
// // import { CreditCard } from "lucide-react";
// // import Image from "next/image";
// // import { getCountryById } from "@/actions/country-actions";
// // import Button from "@/components/button/Button";

// import { getOrderById, OrderItems } from "@/actions/order-action";
// import Button from "@/components/button/Button";
// import ContinueButton from "@/components/order/ContinueButton";
// import { currencyFormat } from "@/lib/utils";
// import clsx from "clsx";
// import Image from "next/image";
// import { CiDeliveryTruck } from "react-icons/ci";
// import { FiCreditCard } from "react-icons/fi";

// // import { getorderAddress } from "@/actions/address-actions";
// // import ContinuarButton from "@/components/mercadopago/ContinuarButton";
// // import { getUserById } from "@/lib/user";

// interface Props {
//   params: {
//     id: string;
//   };
// }

// const OrderDetailPage = async ({ params }: Props) => {
//   const { id } = await params;

//   const { order } = await getOrderById(id);

//   if (!order) {
//     return <div>No se encontro la orden</div>;
//   }

//   return (
//     <div className="flex justify-center items-center sm:px-0 container mx-auto p-2">
//       <div className="flex flex-col w-full">
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//           {/* Carrito */}
//           <div className="flex flex-col justify-start items-start">
//             <h1 className="text-center text-3xl mb-2">
//               {" "}
//               {`Orden #${id.split("-").at(-1)}`}{" "}
//             </h1>
//             <Button
//               variant={order.status === "COMPLETED" ? "success" : "danger"}
//               size="full"
//               className="flex justify-start items-center gap-5 cursor-default mb-5"
//             >
//               <FiCreditCard size={30} />
//               {/* <span className="mx-2">Pendiente de pago</span> */}
//               <span className="text-xs">
//                 {order.status === "COMPLETED" ? "Pagada" : "No pagada"}
//               </span>
//             </Button>

//             {/* Items */}
//             {order &&
//               order!.orderItems.map((item: OrderItems) => (
//                 <div key={item.product.slug} className="flex mb-5">
//                   {item.product.type === "SHIPPING" && (
//                     <div className="mr-5 rounded border-2 border-gray-700 ">
//                       <CiDeliveryTruck size={100} />
//                     </div>
//                   )}
//                   {item.product.imageUrl && (
//                     <Image
//                       src={`${item.product.imageUrl}`}
//                       width={100}
//                       height={100}
//                       style={{
//                         width: "100px",
//                         height: "100px",
//                       }}
//                       alt={item.product.name}
//                       className="mr-5 rounded"
//                     />
//                   )}

//                   <div>
//                     <p>{item.product.name}</p>
//                     <p>
//                       ${item.price} x {item.quantity}
//                     </p>
//                     <p className="font-bold">
//                       Subtotal: {currencyFormat(item.price * item.quantity)}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//           </div>

//           {/* Checkout - Resumen de orden */}
//           <div className="bg-gray-800 w-full rounded-xl shadow-xl p-5">
//             <div>
//               <h2 className="text-lg sm:text-xl mb-2 underline">
//                 Dirección del comprador
//               </h2>
//               <div className="mb-5 ">
//                 <p className="">
//                   {order.orderAddress.firstName} {order.orderAddress.lastName}
//                 </p>
//                 <p>
//                   {order.orderAddress!.streetName}{" "}
//                   {order.orderAddress!.streetNumber} {order.orderAddress!.floor}{" "}
//                   {order.orderAddress!.apartment}
//                 </p>

//                 <p>CP: {order.orderAddress!.postalCode}</p>
//                 <p>
//                   {order.orderAddress!.cityName},{" "}
//                   {order.orderAddress!.country.name}
//                 </p>
//                 <p>
//                   Tel:{" "}
//                   <span className="font-bold ml-2">
//                     {order.orderAddress!.areaCode}
//                     {order.orderAddress!.phone}
//                   </span>
//                 </p>
//               </div>

//               {/* Divider */}

//               <div className="w-full h-0.5 rounded bg-gray-200 mb-5" />
//               {order.shippingAddress && (
//                 <div>
//                   <h2 className="text-lg sm:text-xl mb-2 underline">
//                     Dirección de entrega
//                   </h2>
//                   <div className="mb-5 ">
//                     <p>
//                       {order.shippingAddress?.firstName}{" "}
//                       {order.shippingAddress?.lastName}
//                     </p>
//                     <p>
//                       {order.shippingAddress?.streetName}{" "}
//                       {order.shippingAddress?.streetNumber}{" "}
//                       {order.shippingAddress?.floor}{" "}
//                       {order.shippingAddress?.apartment}{" "}
//                     </p>

//                     <p>CP: {order.shippingAddress?.postalCode} </p>
//                     <p>
//                       {order.shippingAddress?.cityName}{" "}
//                       {order.shippingAddress?.country.name}{" "}
//                     </p>
//                     <p>
//                       Tel:{" "}
//                       <span className="font-bold ml-2">
//                         {order.shippingAddress?.areaCode}{" "}
//                         {order.shippingAddress?.phone}{" "}
//                       </span>
//                     </p>
//                   </div>

//                   {/* Divider */}
//                   <div className="w-full h-0.5 rounded bg-gray-200 mb-5" />
//                 </div>
//               )}
//             </div>
//             <h2 className="text-lg sm:text-xl mb-2 underline">
//               Resumen de orden
//             </h2>

//             <div className="grid grid-cols-2">
//               <span>Cantidad de productos</span>
//               <span className="text-right">
//                 {order?.itemsInOrder === 1
//                   ? "1 artículo"
//                   : `${order?.itemsInOrder} artículos`}
//               </span>

//               <span>Subtotal</span>
//               <span className="text-right">
//                 {currencyFormat(order!.subTotal)}
//               </span>

//               <span>Gastos de envío</span>
//               <span className="text-right">
//                 {currencyFormat(order!.shippingCost)}
//               </span>

//               <span className="mt-5 text-2xl">Total:</span>
//               <span className="mt-5 text-2xl text-right">
//                 {currencyFormat(order!.total)}
//               </span>
//             </div>

//             <div className="mt-5 mb-2 w-full">
//               <div
//                 className={clsx(
//                   "flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5",
//                   {
//                     "bg-red-500": order.status !== "COMPLETED",
//                     "bg-green-700": order.status === "COMPLETED",
//                   }
//                 )}
//               >
//                 <FiCreditCard size={30} />
//                 {/* <span className="mx-2">Pendiente de pago</span> */}
//                 <span className="mx-2">
//                   {order.status === "COMPLETED" ? "Pagada" : "No pagada"}
//                 </span>
//               </div>
//             </div>

//             {/* {!order.isPaid && <ContinuarButton dataMp={dataMp} />} */}

//             {order.status !== "COMPLETED" && (
//               <ContinueButton orderId={order.id} />
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OrderDetailPage;

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getOrderById } from "@/actions/order-action";
import Button from "@/components/button/Button";
import ContinueButton from "@/components/order/ContinueButton";
import { currencyFormat } from "@/lib/utils";
import clsx from "clsx";
import Image from "next/image";
import { CiDeliveryTruck } from "react-icons/ci";
import { FiCreditCard } from "react-icons/fi";
import { useCartStore } from "@/store/cart-store";
import { useAddressStore } from "@/store/address/address-store";
import { useShippingAddressStore } from "@/store/address/shipping-address-store";
import { Order } from "@/lib/interfaces/nuevo";
import { useSuscriptionStore } from "@/store/suscription-store";

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const { clearCart } = useCartStore();
  const clearShippingAddress = useShippingAddressStore(
    (state) => state.clearAddress
  );
  const clearOrderAddress = useAddressStore((state) => state.clearAddress);

  const reset = useSuscriptionStore((state) => state.reset);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { order } = await getOrderById(id as string);
        if (order) {
          setOrder(order);
          clearCart();
          clearShippingAddress();
          clearOrderAddress();
          reset();
        }
      } catch (error) {
        console.error("Error loading order:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, clearCart, clearShippingAddress, clearOrderAddress]);

  if (loading) return <p className="text-center">Cargando...</p>;
  if (!order) return <p className="text-center">No se encontró la orden</p>;

  return (
    <div className="flex justify-center items-center sm:px-0 container mx-auto p-2">
      <div className="flex flex-col w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Carrito */}
          <div className="flex flex-col justify-start items-start">
            <h1 className="text-center text-3xl mb-2">
              {`Orden #${(id as string).split("-").at(-1)}`}
            </h1>
            <Button
              variant={order.status === "COMPLETED" ? "success" : "danger"}
              size="full"
              className="flex justify-start items-center gap-5 cursor-default mb-5"
            >
              <FiCreditCard size={30} />
              <span className="text-xs">
                {order.status === "COMPLETED" ? "Pagada" : "No pagada"}
              </span>
            </Button>

            {order.orderItems.map((item) => (
              <div key={item.product.slug} className="flex mb-5">
                {item.product.type === "SHIPPING" && (
                  <div className="mr-5 rounded border-2 border-gray-700 ">
                    <CiDeliveryTruck size={100} />
                  </div>
                )}
                {item.product.imageUrl && (
                  <Image
                    src={item.product.imageUrl}
                    width={100}
                    height={100}
                    alt={item.product.name}
                    className="mr-5 rounded"
                    style={{ width: "100px", height: "100px" }}
                  />
                )}

                <div>
                  <p>{item.product.name}</p>
                  <p>
                    ${item.price} x {item.quantity}
                  </p>
                  <p className="font-bold">
                    Subtotal: {currencyFormat(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen de orden */}
          <div className="bg-gray-800 w-full rounded-xl shadow-xl p-5">
            <h2 className="text-lg sm:text-xl mb-2 underline">
              Dirección del comprador
            </h2>
            <div className="mb-5">
              <p>
                {order.orderAddress.firstName} {order.orderAddress.lastName}
              </p>
              <p>
                {order.orderAddress.streetName}{" "}
                {order.orderAddress.streetNumber} {order.orderAddress.floor}{" "}
                {order.orderAddress.apartment}
              </p>
              <p>CP: {order.orderAddress.postalCode}</p>
              <p>
                {order.orderAddress.cityName}, {order.orderAddress.country.name}
              </p>
              <p>
                Tel:{" "}
                <span className="font-bold ml-2">
                  {order.orderAddress.areaCode} {order.orderAddress.phone}
                </span>
              </p>
            </div>

            {order.shippingAddress && (
              <>
                <div className="w-full h-0.5 rounded bg-gray-200 mb-5" />
                <h2 className="text-lg sm:text-xl mb-2 underline">
                  Dirección de entrega
                </h2>
                <div className="mb-5">
                  <p>
                    {order.shippingAddress.firstName}{" "}
                    {order.shippingAddress.lastName}
                  </p>
                  <p>
                    {order.shippingAddress.streetName}{" "}
                    {order.shippingAddress.streetNumber}{" "}
                    {order.shippingAddress.floor}{" "}
                    {order.shippingAddress.apartment}
                  </p>
                  <p>CP: {order.shippingAddress.postalCode}</p>
                  <p>
                    {order.shippingAddress.cityName},{" "}
                    {order.shippingAddress.country.name}
                  </p>
                  <p>
                    Tel:{" "}
                    <span className="font-bold ml-2">
                      {order.shippingAddress.areaCode}{" "}
                      {order.shippingAddress.phone}
                    </span>
                  </p>
                </div>
              </>
            )}

            <div className="w-full h-0.5 rounded bg-gray-200 mb-5" />

            <h2 className="text-lg sm:text-xl mb-2 underline">
              Resumen de orden
            </h2>
            <div className="grid grid-cols-2">
              <span>Cantidad de productos</span>
              <span className="text-right">
                {order.itemsInOrder === 1
                  ? "1 artículo"
                  : `${order.itemsInOrder} artículos`}
              </span>
              <span>Subtotal</span>
              <span className="text-right">
                {currencyFormat(order.subTotal)}
              </span>
              <span>Gastos de envío</span>
              <span className="text-right">
                {currencyFormat(order.shippingCost)}
              </span>
              <span className="mt-5 text-2xl">Total:</span>
              <span className="mt-5 text-2xl text-right">
                {currencyFormat(order.total)}
              </span>
            </div>

            <div className="mt-5 mb-2 w-full">
              <div
                className={clsx(
                  "flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5",
                  {
                    "bg-red-500": order.status !== "COMPLETED",
                    "bg-green-700": order.status === "COMPLETED",
                  }
                )}
              >
                <FiCreditCard size={30} />
                <span className="mx-2">
                  {order.status === "COMPLETED" ? "Pagada" : "No pagada"}
                </span>
              </div>
            </div>

            {order.status !== "COMPLETED" && order.companyId === null && (
              <ContinueButton orderId={order.id} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
