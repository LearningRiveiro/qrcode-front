import { getAdminOrders } from "@/actions/order-action";
import Button from "@/components/button/Button";
import AdminOrdersList from "@/components/order/AdminOrderList";

import React from "react";

const AdminOrdersPage = async () => {
  const orders = await getAdminOrders();
  console.log(orders);

  return (
    <div>
      <div className="flex justify-end  mb-4 container mx-auto">
        <Button
          title="Generar Ordenes"
          variant="primary"
          size="md"
          href="/admin/orders/create"
          //className="text-gray-400 hover:text-blue-500"
          // className="text-gray-400 hover:text-blue-500"/node_modules
        />
      </div>
      {orders.data.length > 0 ? (
        <AdminOrdersList orders={orders.data} />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-10">
          <p className="text-2xl text-center text-slate-400">
            No tienes órdenes registradas.
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminOrdersPage;
