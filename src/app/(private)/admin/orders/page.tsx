import { getAdminOrders } from "@/actions/order-action";
import AdminOrdersList from "@/components/order/AdminOrderList";

import React from "react";

const AdminOrdersPage = async () => {
  const orders = await getAdminOrders();
  return (
    <div>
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
