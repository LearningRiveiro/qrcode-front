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
import { useShippingAddressStore } from "@/store/address/shipping-address-store";
import { Order } from "@/lib/interfaces/nuevo";
import { useSuscriptionStore } from "@/store/suscription-store";

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const { clearCart } = useCartStore();
  const clearShippingAddress = useShippingAddressStore((state) => state.clearAddress);
  const reset = useSuscriptionStore((state) => state.reset);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { order } = await getOrderById(id as string);
        if (order) {
          setOrder(order);
          clearCart();
          clearShippingAddress();
          reset();
        }
      } catch (error) {
        console.error("Error loading order:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, clearCart, clearShippingAddress, reset]);

  if (loading)
    return (
      <div className="min-h-[calc(100vh-130px)] flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <p className="text-gray-700 dark:text-gray-200 text-lg">Cargando...</p>
      </div>
    );

  if (!order)
    return (
      <div className="min-h-[calc(100vh-130px)] flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <p className="text-gray-700 dark:text-gray-200 text-lg">
          No se encontró la orden
        </p>
      </div>
    );

  return (
    <div className="min-h-[calc(100vh-130px)] w-full bg-gray-100 dark:bg-gray-900 transition-colors duration-300 flex flex-col items-center justify-start p-4">
      <div className="container mx-auto px-4 py-8 w-full">
        <h1 className="text-3xl font-semibold text-center pb-5 text-gray-900 dark:text-gray-100">
          {`Orden #${(id as string).split("-").at(-1)}`}
        </h1>
        <hr className="border-gray-300 dark:border-gray-700 mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* 🛒 Carrito */}
          <div className="flex flex-col justify-start items-start bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 w-full">
            <Button
              variant={order.status === "COMPLETED" ? "success" : "danger"}
              size="full"
              className="flex justify-start items-center gap-5 cursor-default mb-5"
            >
              <FiCreditCard size={24} />
              <span className="text-sm">
                {order.status === "COMPLETED" ? "Pagada" : "No pagada"}
              </span>
            </Button>

            {order.orderItems.map((item) => (
              <div
                key={item.product.slug}
                className="flex items-start mb-6 border-b border-gray-300 dark:border-gray-700 pb-4"
              >
                {item.product.type === "SHIPPING" && (
                  <div className="mr-5 rounded border border-gray-400 dark:border-gray-600 p-2 flex items-center justify-center">
                    <CiDeliveryTruck size={70} className="text-gray-700 dark:text-gray-200" />
                  </div>
                )}

                {item.product.imageUrl && (
                  <Image
                    src={item.product.imageUrl}
                    width={90}
                    height={90}
                    alt={item.product.name}
                    className="mr-5 rounded"
                  />
                )}

                <div className="flex flex-col text-gray-800 dark:text-gray-200">
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ${item.price} x {item.quantity}
                  </p>
                  <p className="font-semibold mt-1">
                    Subtotal: {currencyFormat(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 📦 Resumen */}
          <div className="w-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-3 underline">
              Dirección del comprador
            </h2>
            <div className="mb-5 text-sm leading-relaxed">
              <p>
                {order.orderAddress.firstName} {order.orderAddress.lastName}
              </p>
              <p>
                {order.orderAddress.streetName} {order.orderAddress.streetNumber}{" "}
                {order.orderAddress.floor} {order.orderAddress.apartment}
              </p>
              <p>CP: {order.orderAddress.postalCode}</p>
              <p>
                {order.orderAddress.cityName}, {order.orderAddress.country.name}
              </p>
              <p>
                Tel:
                <span className="font-bold ml-2">
                  {order.orderAddress.areaCode} {order.orderAddress.phone}
                </span>
              </p>
            </div>

            {order.shippingAddress && (
              <>
                <div className="h-[1px] bg-gray-300 dark:bg-gray-700 my-5" />
                <h2 className="text-xl font-semibold mb-3 underline">
                  Dirección de entrega
                </h2>
                <div className="mb-5 text-sm leading-relaxed">
                  <p>
                    {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                  </p>
                  <p>
                    {order.shippingAddress.streetName}{" "}
                    {order.shippingAddress.streetNumber}{" "}
                    {order.shippingAddress.floor} {order.shippingAddress.apartment}
                  </p>
                  <p>CP: {order.shippingAddress.postalCode}</p>
                  <p>
                    {order.shippingAddress.cityName},{" "}
                    {order.shippingAddress.country.name}
                  </p>
                  <p>
                    Tel:
                    <span className="font-bold ml-2">
                      {order.shippingAddress.areaCode} {order.shippingAddress.phone}
                    </span>
                  </p>
                </div>
              </>
            )}

            <div className="h-[1px] bg-gray-300 dark:bg-gray-700 my-5" />

            <h2 className="text-xl font-semibold mb-3 underline">Resumen de orden</h2>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <span>Cantidad de productos</span>
              <span className="text-right">
                {order.itemsInOrder === 1
                  ? "1 artículo"
                  : `${order.itemsInOrder} artículos`}
              </span>
              <span>Subtotal</span>
              <span className="text-right">{currencyFormat(order.subTotal)}</span>
              <span>Gastos de envío</span>
              <span className="text-right">{currencyFormat(order.shippingCost)}</span>
              <span className="mt-4 text-lg font-semibold">Total:</span>
              <span className="mt-4 text-lg text-right font-semibold">
                {currencyFormat(order.total)}
              </span>
            </div>

            <div className="mt-6">
              <div
                className={clsx(
                  "flex items-center rounded-lg py-2 px-3 text-sm font-semibold text-white mb-4",
                  {
                    "bg-red-500": order.status !== "COMPLETED",
                    "bg-green-700": order.status === "COMPLETED",
                  }
                )}
              >
                <FiCreditCard size={22} />
                <span className="ml-3">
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
