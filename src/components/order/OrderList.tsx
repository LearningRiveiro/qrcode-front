// "use client";

// // import Button from "@/components/button/Button";
// import React from "react";
// import Button from "../button/Button";

// interface OrderItem {
//   id: string;
//   product: {
//     name: string;
//   };
//   quantity: number;
//   price: number;
// }

// interface Payment {
//   paymentUrl?: string;
// }

// interface Order {
//   id: string;
//   status: "COMPLETED" | "PENDING";
//   createdAt: string;
//   orderItems: OrderItem[];
//   subTotal: number;
//   shippingCost: number;
//   total: number;
//   payment?: Payment;
// }

// interface Props {
//   orders: Order[];
// }

// const OrdersList = ({ orders }: Props) => {
//   const getStatusBadge = (status: string) => {
//     return status === "COMPLETED"
//       ? "bg-green-500 text-white"
//       : "bg-yellow-500 text-black";
//   };

//   return (
//     <div className="bg-gray-800 min-h-screen p-6">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-white text-3xl font-bold text-center mb-6">
//           Órdenes
//         </h1>

//         <div className="flex justify-between items-center mb-6"></div>
//       </div>

//       {/* Table */}
//       <div className="bg-gray-700 rounded-lg overflow-hidden shadow-lg">
//         <table className="w-full">
//           <thead>
//             <tr className="bg-gray-600 text-white text-sm font-medium">
//               <th className="text-left p-4 border-r border-gray-500 font-semibold">
//                 ID ORDEN
//               </th>
//               <th className="text-left p-4 border-r border-gray-500 font-semibold">
//                 FECHA
//               </th>

//               <th className="text-left p-4 border-r border-gray-500 font-semibold">
//                 SUBTOTAL
//               </th>
//               <th className="text-left p-4 border-r border-gray-500 font-semibold">
//                 ENVÍO
//               </th>
//               <th className="text-left p-4 border-r border-gray-500 font-semibold">
//                 TOTAL
//               </th>
//               <th className="text-left p-4 border-r border-gray-500 font-semibold">
//                 ESTADO
//               </th>
//               <th className="text-left p-4 font-semibold">ACCIONES</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.map((order, index) => (
//               <tr
//                 key={order.id}
//                 className={`text-white text-sm ${
//                   index % 2 === 0 ? "bg-gray-700" : "bg-gray-650"
//                 } hover:bg-gray-600 transition-colors duration-200`}
//               >
//                 <td className="p-4 border-r border-gray-600">
//                   <span className="font-mono text-blue-300">
//                     #{order.id.slice(0, 8)}
//                   </span>
//                 </td>
//                 <td className="p-4 border-r border-gray-600">
//                   <span className="text-gray-200">
//                     {new Date(order.createdAt).toLocaleString("es-ES")}
//                   </span>
//                 </td>

//                 <td className="p-4 border-r border-gray-600">
//                   <span className="font-medium text-gray-200 ">
//                     ${order.subTotal.toFixed(2)}
//                   </span>
//                 </td>
//                 <td className="p-4 border-r border-gray-600">
//                   <span className="font-medium text-gray-200">
//                     ${order.shippingCost.toFixed(2)}
//                   </span>
//                 </td>
//                 <td className="p-4 border-r border-gray-600">
//                   <span className="font-bold text-lg text-white">
//                     ${order.total.toFixed(2)}
//                   </span>
//                 </td>
//                 <td className="p-4 border-r border-gray-600">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
//                       order.status
//                     )}`}
//                   >
//                     {order.status === "COMPLETED" ? "COMPLETADA" : "PENDIENTE"}
//                   </span>
//                 </td>
//                 <td className="p-4">
//                   <div className="flex gap-2 items-center">
//                     {/* Continue button for pending orders without payment URL */}
//                     <Button
//                       title="Info"
//                       href={`/orders/${order.id}`}
//                       variant="primary"
//                       size="sm"
//                     />
//                     {order.status === "PENDING" &&
//                       !order.payment?.paymentUrl && (
//                         <Button
//                           title="Continuar"
//                           href={`/orders/${order.id}`}
//                           variant="secondary"
//                           size="sm"
//                         />
//                       )}

//                     {/* Payment button for orders with payment URL */}
//                     {order.status !== "COMPLETED" &&
//                       order.payment?.paymentUrl && (
//                         <Button
//                           href={order.payment.paymentUrl}
//                           title="Pagar Ahora"
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           size="sm"
//                           variant="success"
//                         />
//                       )}
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-center items-center mt-6 gap-4">
//         <button className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded text-sm transition-colors duration-200">
//           Anterior
//         </button>
//         <span className="text-white text-sm font-medium">Página 1 de 2</span>
//         <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-colors duration-200">
//           Siguiente
//         </button>
//       </div>
//     </div>
//   );
// };

// export default OrdersList;

"use client";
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
}

interface Props {
  orders: Order[];
}

const OrdersList = ({ orders }: Props) => {
  const getStatusBadge = (status: string) => {
    return status === "COMPLETED"
      ? "bg-green-500 text-white"
      : "bg-yellow-500 text-black";
  };

  return (
    <div className="bg-gray-800 min-h-screen p-4 md:p-6 ">
      {/* Header */}
      <div className="mb-8 ">
        <h1 className="text-white text-2xl md:text-3xl font-bold text-center mb-6">
          Órdenes
        </h1>
      </div>

      {/* Grid Container */}
      <div className="bg-gray-700 rounded-lg overflow-hidden shadow-lg container mx-auto">
        {/* Header Grid */}
        <div className="hidden md:grid md:grid-cols-5 bg-gray-600 text-white text-sm font-semibold">
          <div className="p-4 border-r border-gray-500 ">ID ORDEN</div>
          <div className="p-4 border-r border-gray-500 text-center">FECHA</div>
          {/* <div className="p-4 border-r border-gray-500">SUBTOTAL</div>
          <div className="p-4 border-r border-gray-500">ENVÍO</div> */}
          <div className="p-4 border-r border-gray-500 text-center">TOTAL</div>
          <div className="p-4 border-r border-gray-500 text-center">ESTADO</div>
          <div className="p-4 text-center">ACCIONES</div>
        </div>

        {/* Orders Grid */}
        <div className="divide-y divide-gray-200">
          {orders.map((order, index) => (
            <div key={order.id}>
              {/* Desktop Grid Layout */}
              <div
                className={`hidden md:grid md:grid-cols-5 text-white text-sm ${
                  index % 2 === 0 ? "bg-gray-800" : "bg-gray-650"
                } `}
              >
                <div className="p-4 border-r border-gray-600 flex items-center ">
                  <span className="font-mono text-blue-300 ">
                    #{order.id.slice(0, 8)}
                  </span>
                </div>
                <div className="p-4 border-r border-gray-600 flex items-center justify-center">
                  <span className="text-gray-200">
                    {new Date(order.createdAt).toLocaleString("es-ES")}
                  </span>
                </div>
                {/* <div className="p-4 border-r border-gray-600 flex items-center">
                  <span className="font-medium text-gray-200">
                    ${order.subTotal.toFixed(2)}
                  </span>
                </div>
                <div className="p-4 border-r border-gray-600 flex items-center">
                  <span className="font-medium text-gray-200">
                    ${order.shippingCost.toFixed(2)}
                  </span>
                </div> */}
                <div className="p-4 border-r border-gray-600 flex items-center justify-center">
                  <span className="font-bold  text-white">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
                <div className="p-4 border-r border-gray-600 flex items-center justify-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                      order.status
                    )}`}
                  >
                    {order.status === "COMPLETED" ? "COMPLETADA" : "PENDIENTE"}
                  </span>
                </div>
                <div className="p-4 flex items-center justify-center">
                  <div className="flex gap-2 items-center ">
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

      {/* Pagination */}
      {/* <div className="flex flex-col sm:flex-row justify-center items-center mt-6 gap-4">
        <button className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded text-sm transition-colors duration-200 w-full sm:w-auto">
          Anterior
        </button>
        <span className="text-white text-sm font-medium">Página 1 de 2</span>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-colors duration-200 w-full sm:w-auto">
          Siguiente
        </button>
      </div> */}
    </div>
  );
};

export default OrdersList;
