import { getUserOrders } from "@/actions/order-action";
import Button from "@/components/button/Button";
import OrdersList from "@/components/order/OrderList";
import React from "react";

const UserOrdersPage = async () => {
  const orders = await getUserOrders();
  return (
    <div>
      <Button href="/" title="Volver al inicio" variant="primary" size="md" />
      {orders.data.length > 0 ? (
        <OrdersList orders={orders.data} />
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

export default UserOrdersPage;
