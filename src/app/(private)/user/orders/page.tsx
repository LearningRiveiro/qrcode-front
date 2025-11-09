import { getUserOrders } from "@/actions/order-action";
import OrdersList from "@/components/order/OrderList";
import React from "react";

const UserOrdersPage = async () => {
  const orders = await getUserOrders();

  return (
    <div className="w-full min-h-[calc(100vh-130px)] p-4 flex flex-col items-center justify-start bg-background text-foreground transition-colors duration-300">
      {orders.data.length > 0 ? (
        <OrdersList orders={orders.data} />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-6">
          <p className="text-2xl text-muted-foreground">
            No tienes órdenes registradas.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserOrdersPage;
