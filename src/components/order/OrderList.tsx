"use client";
import { Company } from "@/lib/zod";
import Button from "../button/Button";

interface OrderItem {
  id: string;
  product: {
    name: string;
  };
  quantity: number;
  price: number;
}

interface Payment {
  paymentUrl?: string;
}

interface Order {
  id: string;
  status: "COMPLETED" | "PENDING";
  createdAt: string;
  orderItems: OrderItem[];
  subTotal: number;
  shippingCost: number;
  total: number;
  payment?: Payment;
  company?: Company;
}

interface Props {
  orders: Order[];
}

const OrdersList = ({ orders }: Props) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-500/90 dark:bg-green-600/80 text-white";
      case "PENDING":
        return "bg-yellow-400/90 dark:bg-yellow-500/70 text-black dark:text-gray-900";
      default:
        return "bg-muted text-foreground";
    }
  };

  return (
    <div className="bg-background text-foreground w-full h-full p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-6">
          Órdenes
        </h1>
      </div>

      {/* Grid Container */}
      <div
        className="bg-card rounded-lg overflow-hidden shadow-md 
        border border-slate-300 dark:border-slate-700 
        container mx-auto transition-colors duration-300"
      >
        {/* Header Grid */}
        <div
          className="hidden md:grid md:grid-cols-5 
          bg-muted text-muted-foreground text-sm font-semibold 
          border-b border-slate-300 dark:border-slate-700"
        >
          <div className="p-2 border-r border-slate-300 dark:border-slate-700">
            ID ORDEN
          </div>
          <div className="p-2 border-r border-slate-300 dark:border-slate-700 text-center">
            FECHA
          </div>
          <div className="p-2 border-r border-slate-300 dark:border-slate-700 text-center">
            TOTAL
          </div>
          <div className="p-2 border-r border-slate-300 dark:border-slate-700 text-center">
            ESTADO
          </div>
          <div className="p-2 text-center">ACCIONES</div>
        </div>

        {/* Orders Grid */}
        <div className="divide-y divide-slate-300 dark:divide-slate-700">
          {orders.map((order, index) => (
            <div key={order.id}>
              {/* Desktop Grid Layout */}
              <div
                className={`hidden md:grid md:grid-cols-5 text-sm ${
                  index % 2 === 0
                    ? "bg-card"
                    : "bg-muted/50 dark:bg-muted/40"
                } hover:bg-muted/70 dark:hover:bg-muted/30 transition-colors`}
              >
                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center">
                  <span className="font-mono text-blue-600 dark:text-blue-400">
                    #{order.id.slice(0, 8)}
                  </span>
                </div>

                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center justify-center">
                  <span>
                    {new Date(order.createdAt).toLocaleString("es-ES")}
                  </span>
                </div>

                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center justify-center">
                  <span className="font-semibold">${order.total.toFixed(2)}</span>
                </div>

                <div className="p-4 border-r border-slate-300 dark:border-slate-700 flex items-center justify-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                      order.status
                    )}`}
                  >
                    {order.status === "COMPLETED"
                      ? "COMPLETADA"
                      : "PENDIENTE"}
                  </span>
                </div>

                <div className="p-4 flex items-center justify-center">
                  <div className="flex gap-2 items-center">
                    <Button
                      title="Info"
                      href={`/orders/${order.id}`}
                      variant="primary"
                      size="sm"
                    />
                    {order.status === "PENDING" &&
                      !order.payment?.paymentUrl && (
                        <Button
                          title="Continuar"
                          href={`/orders/${order.id}`}
                          variant="secondary"
                          size="sm"
                        />
                      )}
                    {order.status !== "COMPLETED" &&
                      order.payment?.paymentUrl && (
                        <Button
                          href={order.payment.paymentUrl}
                          title="Pagar"
                          target="_blank"
                          rel="noopener noreferrer"
                          size="sm"
                          variant="success"
                        />
                      )}
                  </div>
                </div>
              </div>

              {/* Mobile Card Layout */}
              <div
                className={`md:hidden p-4 ${
                  index % 2 === 0
                    ? "bg-card"
                    : "bg-muted/50 dark:bg-muted/40"
                } hover:bg-muted/70 dark:hover:bg-muted/30 transition-colors`}
              >
                <div className="grid grid-cols-1 gap-3">
                  {/* Order ID and Status Row */}
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-blue-600 dark:text-blue-400 text-lg">
                      #{order.id.slice(0, 8)}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                        order.status
                      )}`}
                    >
                      {order.status === "COMPLETED"
                        ? "COMPLETADA"
                        : "PENDIENTE"}
                    </span>
                  </div>

                  {/* Date */}
                  <div className="text-sm">
                    <span className="text-muted-foreground">Fecha: </span>
                    {new Date(order.createdAt).toLocaleString("es-ES")}
                  </div>

                  {/* Totals */}
                  <div className="grid grid-cols-3 gap-4 text-sm text-center">
                    <div>
                      <span className="text-muted-foreground block">
                        Subtotal:
                      </span>
                      <span className="font-medium">
                        ${order.subTotal.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block">Envío:</span>
                      <span className="font-medium">
                        ${order.shippingCost.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block">Total:</span>
                      <span className="font-semibold">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <hr className="border-slate-300 dark:border-slate-700 my-2" />
                  <div className="flex gap-2 pt-2 justify-center">
                    <Button
                      title="Info"
                      href={`/orders/${order.id}`}
                      variant="primary"
                      size="sm"
                    />
                    {order.status === "PENDING" &&
                      !order.payment?.paymentUrl && (
                        <Button
                          title="Continuar"
                          href={`/orders/${order.id}`}
                          variant="secondary"
                          size="sm"
                        />
                      )}
                    {order.status !== "COMPLETED" &&
                      order.payment?.paymentUrl && (
                        <Button
                          href={order.payment.paymentUrl}
                          title="Pagar"
                          target="_blank"
                          rel="noopener noreferrer"
                          size="sm"
                          variant="success"
                        />
                      )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrdersList;
