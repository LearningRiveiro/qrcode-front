"use client";

import React, { useEffect, useState } from "react";
import Button from "../button/Button";
import { formatNumber } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import MiniCart from "../cart/MiniCart";
import { useAddressStore } from "@/store/address/address-store";
import { useShippingAddressStore } from "@/store/address/shipping-address-store";
import { useRouter } from "next/navigation";
import { createOrder, CreateOrderType } from "@/actions/order-action";
import { getShippingProductPrice } from "@/actions/product-actions";
import { useSuscriptionStore } from "@/store/suscription-store";

const SumaryOrder = () => {
  const cart = useCartStore((state) => state.cart);
  const { getSummaryInformation } = useCartStore();
  const { subTotal, total, itemsInCart } = getSummaryInformation();
  const orderAddress = useAddressStore((state) => state.address);
  const shippingAddress = useShippingAddressStore((state) => state.address);

  // const clearShippingAddress = useShippingAddressStore(
  //   (state) => state.clearAddress
  // );

  // const clearOrderAddress = useAddressStore((state) => state.clearAddress);
  // const { clearCart } = useCartStore();

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [shippingPrice, setShippingPrice] = useState(0);

  const suscriptionId = useSuscriptionStore((state) => state.suscriptionId);

  useEffect(() => {
    const hasPhysicalProducts = cart.some(
      (product) => product.type === "PHYSICAL"
    );
    if (hasPhysicalProducts) {
      getShippingProductPrice().then((price) => setShippingPrice(price));
    }
  }, [cart]);

  const router = useRouter();

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);

    const productsToOrder = cart.map((product) => ({
      productId: product.id,
      quantity: product.quantity,
    }));

    delete orderAddress.countryName;

    delete shippingAddress.countryName;

    const orderPayload: CreateOrderType = {
      items: productsToOrder,
      orderAddress: orderAddress,
      suscriptionId: suscriptionId || undefined,
    };

    if (shippingAddress.firstName) {
      orderPayload.shippingAddress = shippingAddress;
    }

    const resp = await createOrder(orderPayload);

    if (!resp.ok) {
      // console.log("error en sumary", resp.error);
      setErrorMessage(resp.error);
      setIsPlacingOrder(false);
      return;
    }
    router.replace("/orders/" + resp.data.order?.id);

    // startTransition(() => {
    //   clearCart();
    //   clearShippingAddress();
    //   clearOrderAddress();
    // });
  };

  return (
    <div className="bg-gray-800 text-white  rounded-lg p-5">
      <MiniCart />
      <h2 className="text-2xl font-bold mb-4">Resumen</h2>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Total Items:</span>
          <span>{itemsInCart}</span>
        </div>
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>${formatNumber(subTotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Gastos de envío:</span>
          <span>${formatNumber(shippingPrice)}</span>
        </div>
      </div>
      <div className="border-t pt-4">
        <div className="flex justify-between items-center text-xl font-semibold">
          <span>Total:</span>
          <span>${formatNumber(total + shippingPrice)}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-wrap lg:justify-evenly items-center  mt-5 w-full">
        <Button
          title="Volver"
          type="button"
          variant="secondary"
          onClick={() => router.back()}
          className="w-full lg:w-auto"
        />
        <Button
          onClick={() => router.push("/cart")}
          title="Cancelar"
          variant="danger"
          size="md"
          className="w-full lg:w-auto"
        />
        <Button
          onClick={handlePlaceOrder}
          title={isPlacingOrder ? "Confirmando Orden ..." : "Confirmar Orden"}
          variant="primary"
          size="md"
          disabled={isPlacingOrder}
          className="w-full lg:w-auto"
        />
      </div>

      {errorMessage && (
        <div className="flex justify-center items-center text-xl font-semibold  text-white p-2 rounded-lg my-2 border border-red-500 mt-2">
          <p className="text-red-500 text-sm">{errorMessage}</p>
        </div>
      )}
    </div>
  );
};

export default SumaryOrder;
