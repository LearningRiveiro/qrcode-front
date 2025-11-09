"use client";

import Button from "@/components/button/Button";
import ProductsInCart from "@/components/cart/Cart";
import SumaryCart from "@/components/cart/SumaryCart";
import { useCartStore } from "@/store/cart-store";
import { FaCartShopping } from "react-icons/fa6";

const CartPage = () => {
  const { cart } = useCartStore();

  return (
    <div className="bg-background text-foreground min-h-custom w-full flex flex-col justify-start p-4 md:p-6">
      <div className="container mx-auto w-full px-4 py-8">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Carrito de Compras
        </h1>

        {/* Divider */}
        <div className="border-b border-border mb-10" />

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-10">
            <FaCartShopping
              size={100}
              className="text-muted-foreground opacity-70"
            />
            <p className="text-xl md:text-2xl text-muted-foreground">
              El carrito está vacío.
            </p>
            <Button href="/" title="Volver" variant="primary" size="md" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16 mt-5">
              {/* Lista de productos */}
              <div className="md:col-span-3 space-y-8">
                <div className="bg-card rounded-lg shadow-md border border-border p-4">
                  <ProductsInCart />
                </div>

                <div className="flex flex-wrap justify-center md:justify-evenly items-center gap-4">
                  <Button
                    title="Vaciar carrito"
                    variant="danger"
                    size="md"
                    onClick={() => useCartStore.getState().clearCart()}
                  />
                  <Button
                    href="/"
                    title="Seguir comprando"
                    variant="primary"
                    size="md"
                  />
                </div>
              </div>

              {/* Resumen */}
              <div className="md:col-span-2">
                <div className="bg-card rounded-lg shadow-md border border-border p-6">
                  <SumaryCart />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
