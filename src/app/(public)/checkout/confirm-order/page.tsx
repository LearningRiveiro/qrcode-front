"use client";

import BillingAddressCard from "@/components/address/BillingAddressCard";
import ShippingAddressCard from "@/components/address/ShippingAddressCard";
import Button from "@/components/button/Button";
import SumaryOrder from "@/components/order/SumaryOrder";
import { useShippingAddressStore } from "@/store/address/shipping-address-store";
import { useCartStore } from "@/store/cart-store";
import { FaCartShopping } from "react-icons/fa6";

const ConfirmOrderPage = () => {
  const { cart } = useCartStore();
  const shippingAddress = useShippingAddressStore((state) => state.address);

  return (
    <div className="min-h-[calc(100vh-130px)] w-full bg-gray-100 dark:bg-gray-900 transition-colors duration-300 flex flex-col items-center justify-start p-4">
      <div className="container mx-auto px-4 py-8 w-full">
        <h1 className="text-3xl font-semibold text-center pb-5 text-gray-900 dark:text-gray-100">
          Confirmación de orden
        </h1>
        <hr className="border-gray-300 dark:border-gray-700 mb-12" />

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-8">
            <FaCartShopping
              size={100}
              className="text-gray-700 dark:text-gray-300"
            />
            <p className="text-2xl text-gray-700 dark:text-gray-300">
              El carrito está vacío.
            </p>
            <Button href="/" title="Volver" variant="primary" size="md" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-6 gap-10 mt-5 w-full">
            <div className="md:col-span-3 space-y-8">
              <BillingAddressCard />
              {shippingAddress.firstName && <ShippingAddressCard />}
            </div>
            <div className="md:col-span-3">
              <SumaryOrder />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfirmOrderPage;
