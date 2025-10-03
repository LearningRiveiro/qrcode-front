"use client";
import { Company } from "@/lib/zod";
import Button from "../button/Button";
import { useState } from "react";
import { MdClose } from "react-icons/md";
import CorporatePaymentTable from "./CorporatePaymentTable";
import CorporatePaymentForm from "./CorporatePaymentForm";
import { formatIsoToDDMMYYYY } from "@/lib/utils";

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

export interface CorporatePayment {
  paymentMethod: string;
  transactionAmount: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
  orderId: string;
  userId: string;
  id: string;
}

interface Order {
  id: string;
  status: "COMPLETED" | "PENDING";
  createdAt: string;
  orderItems: OrderItem[];
  subTotal: number;
  shippingCost: number;
  total: number;
  balance: number;
  payment?: Payment;
  company?: Company;
  corporatePayment?: CorporatePayment[];
  companyId: string;
  userId: string;
}

interface Props {
  orders: Order[];
  refreshOrders: () => Promise<void>;
}

const AdminOrdersList = ({ orders, refreshOrders }: Props) => {
  const getStatusBadge = (status: string) => {
    return status === "COMPLETED"
      ? "bg-green-500 text-white"
      : "bg-yellow-500 text-black";
  };

  const [openOrderId, setOpenOrderId] = useState<string | null>(null);
  const [openPaymentId, setOpenPaymentId] = useState<string | null>(null);

  const handleShow = (orderId: string) => {
    setOpenOrderId(openOrderId === orderId ? null : orderId);
  };
  const handleShowPayment = (paymentId: string) => {
    setOpenPaymentId(openPaymentId === paymentId ? null : paymentId);
  };

  console.table(orders);

  return (
    <div className="bg-gray-800 h-full p-2 md:p-6 ">
      {/* Grid Container */}
      <div className="bg-gray-700 rounded-lg overflow-hidden shadow-lg container mx-auto">
        {/* Header Grid */}
        <div className="hidden md:grid md:grid-cols-8 bg-gray-600 text-white text-sm font-semibold">
          <div className="p-2 border-r border-gray-500 ">ID ORDEN</div>
          <div className="p-2 border-r border-gray-500 text-center">FECHA</div>
          <div className="p-2 border-r border-gray-500 text-center">
            COMPAÑIA
          </div>
          {/* <div className="p-4 border-r border-gray-500">SUBTOTAL</div>
          <div className="p-4 border-r border-gray-500">ENVÍO</div> */}
          <div className="p-2 border-r border-gray-500 text-center">TOTAL</div>
          <div className="p-2 border-r border-gray-500 text-center">SALDO</div>
          <div className="p-2 border-r border-gray-500 text-center">ESTADO</div>
          <div className="p-2 text-center span-2">ACCIONES</div>
        </div>

        {/* Orders Grid */}
        <div className="divide-y divide-gray-600 ">
          {orders.map((order, index) => (
            <div key={order.id}>
              {/* Desktop Grid Layout */}
              <div
                className={`hidden md:grid md:grid-cols-8 text-white text-sm ${
                  index % 2 === 0 ? "bg-gray-800" : "bg-gray-650"
                } `}
              >
                <div className="p-2 border-r border-gray-600 flex items-center ">
                  <span className="font-mono text-blue-300 ">
                    #{order.id.slice(-12)}
                  </span>
                </div>
                <div className="p-2 border-r border-gray-600 flex items-center justify-center">
                  <span className="text-gray-200">
                    {/* {new Date(order.createdAt).toLocaleString("es-ES")} */}
                    {formatIsoToDDMMYYYY(order.createdAt)}
                  </span>
                </div>

                <div className="p-2 border-r border-gray-600 flex items-center justify-center">
                  <span className="font-bold  text-white">
                    {order.company?.name}
                  </span>
                </div>
                <div className="p-2 border-r border-gray-600 flex items-center justify-center">
                  <span className="font-bold  text-white">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
                <div className="p-2 border-r border-gray-600 flex items-center justify-center">
                  <span className="font-bold  text-white">
                    ${order.balance.toFixed(2)}
                  </span>
                </div>
                <div className="p-2 border-r border-gray-600 flex items-center justify-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                      order.status
                    )}`}
                  >
                    {order.status === "COMPLETED" ? "COMPLETADA" : "PENDIENTE"}
                  </span>
                </div>
                <div className="p-2 flex  items-center justify-start span-2">
                  <div className="flex gap-2 items-center ">
                    <Button
                      title="Info"
                      href={`/orders/${order.id}`}
                      variant="primary"
                      size="sm"
                    />
                    {order.corporatePayment &&
                      order.corporatePayment.length > 0 && (
                        <Button
                          title={order.balance > 0 ? "Parcial" : "Cobros"}
                          onClick={() => handleShow(order.id)}
                          variant="secondary"
                          size="sm"
                        />
                      )}
                    {order.balance > 0 && order.companyId !== null && (
                      <Button
                        onClick={() => handleShowPayment(order.id)}
                        title="Cobrar"
                        size="sm"
                        variant="success"
                      />
                    )}
                  </div>

                  {openOrderId === order.id && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                      <div className="bg-slate-800 p-6 rounded-lg shadow-xl max-w-[80%] max-h-[80%] h-full w-full flex flex-col justify-start items-center relative">
                        <h2 className="text-xl text-center font-bold mb-4 text-white">
                          Cobros Parcial Orden: #{order.id.slice(-12)}
                        </h2>

                        {order.corporatePayment &&
                          order.corporatePayment.length === 0 && (
                            <p className="text-center text-gray-300">
                              No hay pagos
                            </p>
                          )}

                        {order.corporatePayment &&
                          order.corporatePayment.length > 0 && (
                            <CorporatePaymentTable
                              payments={order.corporatePayment}
                            />
                          )}
                        <div className="mt-4 flex justify-end space-x-2">
                          <Button
                            variant="secondary"
                            onClick={() => setOpenOrderId(null)}
                            size="sm"
                            className="text-gray-400 hover:text-blue-500 absolute top-0 right-4"
                          >
                            <MdClose size={20} color="white" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {openPaymentId === order.id && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                      <div className="bg-slate-800 p-6 rounded-lg shadow-xl max-w-[80%] max-h-[80%] h-full w-full flex flex-col justify-start items-center relative">
                        <h2 className="text-xl text-center font-bold my-10 text-white">
                          Ingresar Cobros para Órden: #{order.id.slice(-12)}
                        </h2>

                        <CorporatePaymentForm
                          orderId={order.id}
                          balance={order.balance}
                          setOpenPaymentId={setOpenPaymentId}
                          refreshOrders={refreshOrders}
                        />
                        <div className="mt-4 flex justify-end space-x-2">
                          <Button
                            variant="secondary"
                            onClick={() => setOpenPaymentId(null)}
                            size="sm"
                            className="text-gray-400 hover:text-blue-500 absolute top-0 right-4"
                          >
                            <MdClose size={20} color="white" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile Card Layout */}
              <div
                className={`md:hidden p-4  ${
                  index % 2 === 0 ? "bg-gray-700" : "bg-gray-650"
                } hover:bg-gray-600 transition-colors duration-200`}
              >
                <div className="grid grid-cols-1 gap-3">
                  {/* Order ID and Status Row */}
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-blue-300 text-lg">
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
                  <div className="text-gray-300 text-sm">
                    <span className="text-gray-400">Fecha: </span>
                    {new Date(order.createdAt).toLocaleString("es-ES")}
                  </div>

                  <div className="text-gray-300 text-sm">
                    <span className="text-gray-400">Compañía: </span>
                    {order.company?.name}
                  </div>

                  {/* Financial Info Grid */}
                  <div className="grid grid-cols-3  gap-4 text-sm ">
                    <div>
                      <span className="text-gray-400 block text-center">
                        Subtotal:
                      </span>
                      <span className="text-white font-medium text-center block">
                        ${order.subTotal.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-center">
                        Envío:
                      </span>
                      <span className="text-white font-medium text-center block">
                        ${order.shippingCost.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-center">
                        Total:
                      </span>
                      <span className="font-bold  text-white font-mediun text-center block">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <hr />

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      title="Info"
                      href={`/orders/${order.id}`}
                      variant="primary"
                      size="sm"
                    />
                    {order.corporatePayment &&
                      order.corporatePayment.length > 0 && (
                        <Button
                          title={order.balance > 0 ? "Parcial" : "Cobros"}
                          onClick={() => handleShow(order.id)}
                          variant="secondary"
                          size="sm"
                        />
                      )}
                    {order.balance > 0 && order.companyId !== null && (
                      <Button
                        onClick={() => handleShowPayment(order.id)}
                        title="Cobrar"
                        size="sm"
                        variant="success"
                      />
                    )}

                    {openOrderId === order.id && (
                      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-slate-800 p-6 rounded-lg shadow-xl  h-full w-full flex flex-col justify-start items-center relative">
                          <h2 className="text-xl text-center font-bold mb-4 text-white">
                            Pagos Órden # {order.id.slice(-12)}
                          </h2>

                          {order.corporatePayment &&
                            order.corporatePayment.length === 0 && (
                              <p className="text-center text-gray-300">
                                No hay pagos
                              </p>
                            )}

                          {order.corporatePayment &&
                            order.corporatePayment.length > 0 && (
                              // <CorporateTable contacts={company.contacts} />
                              // <p className="text-center text-white">{order.id}</p>
                              <CorporatePaymentTable
                                payments={order.corporatePayment}
                              />
                            )}
                          <div className="mt-4 flex justify-end space-x-2">
                            <Button
                              variant="secondary"
                              onClick={() => setOpenOrderId(null)}
                              size="sm"
                              className="text-gray-400 hover:text-blue-500 absolute top-0 right-4"
                            >
                              <MdClose size={20} color="white" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                    {openPaymentId === order.id && (
                      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-slate-800 p-6 rounded-lg shadow-xl max-w-[80%] max-h-[80%] h-full w-full flex flex-col justify-start items-center relative">
                          <h2 className="text-xl text-center font-bold my-10 text-white">
                            Ingresar Cobros para Órden: #{order.id.slice(-12)}
                          </h2>

                          <CorporatePaymentForm
                            orderId={order.id}
                            balance={order.balance}
                            setOpenPaymentId={setOpenPaymentId}
                            refreshOrders={refreshOrders}
                          />

                          <div className="mt-4 flex justify-end space-x-2">
                            <Button
                              variant="secondary"
                              onClick={() => setOpenPaymentId(null)}
                              size="sm"
                              className="text-gray-400 hover:text-blue-500 absolute top-0 right-4"
                            >
                              <MdClose size={20} color="white" />
                            </Button>
                          </div>
                        </div>
                      </div>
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

export default AdminOrdersList;
