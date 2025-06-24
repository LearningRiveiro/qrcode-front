"use client";

import Button from "@/components/button/Button";
import React from "react";

interface Order {
  id: string;
  status: string;
  subTotal: number;
  shippingCost: number;
  total: number;
  createdAt: string;
  payment?: {
    status: string;
    paymentMethod: string;
    preferenceId: string;
    paymentUrl?: string;
  };
  orderItems: {
    id: string;
    quantity: number;
    price: number;
    product: {
      name: string;
      imageUrl: string;
    };
  }[];
}

interface Props {
  orders: Order[];
}

const OrdersList = ({ orders }: Props) => {
  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="border p-4 rounded-md shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold">
              Orden #{order.id.slice(0, 8)}
            </h2>
            <span
              className={`text-sm px-2 py-1 rounded ${
                order.status === "COMPLETED"
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {order.status}
            </span>
          </div>

          <div className="text-sm text-gray-600 mb-2">
            <p>Fecha: {new Date(order.createdAt).toLocaleDateString()}</p>
          </div>

          <ul className="text-sm list-disc list-inside mb-2">
            {order.orderItems.map((item) => (
              <li key={item.id}>
                {item.product.name} {item.quantity} × {item.price} =
                {item.price * item.quantity}
              </li>
            ))}
          </ul>

          <p>subtotal: $ {order.subTotal}</p>
          <p>gatos de envio: $ {order.shippingCost}</p>
          <p>total: $ {order.total}</p>

          {order.status === "PENDING" && !order.payment?.paymentUrl && (
            <Button
              href={`/orders/${order.id}`}
              target="_self"
              variant="primary"
              className="mt-2"
            >
              Continuar
            </Button>
          )}

          {/* Mostrar botón de pago si no está completada */}
          {order.status !== "COMPLETED" && order.payment?.paymentUrl && (
            <Button
              href={order.payment.paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="success"
              className="mt-2"
            >
              Pagar ahora
            </Button>
          )}
        </div>
      ))}
    </div>
  );
};

export default OrdersList;
