"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/products/ProductCard";
import { getProductByType } from "@/actions/product-actions";
import { CartProduct } from "@/store/cart-store";
import { useSuscriptionStore } from "@/store/suscription-store";

const RenewSuscription = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [product, setProduct] = useState<CartProduct | null>(null);

  const suscriptionId = searchParams.get("suscription");

  const setSuscriptionId = useSuscriptionStore(
    (state) => state.setSuscriptionId
  );

  // const reset = useSuscriptionStore((state) => state.reset);

  useEffect(() => {
    if (!suscriptionId) {
      router.push("/");
      return;
    }
    setSuscriptionId(suscriptionId);

    const fetchProduct = async () => {
      try {
        const result = await getProductByType("SUSCRIPTION");
        setProduct(result);
      } catch (error) {
        console.error("Error fetching product", error);
        router.push("/");
      }
    };

    fetchProduct();

    // return () => {
    //   reset();
    // };
  }, [suscriptionId, router, setSuscriptionId]);

  if (!suscriptionId) {
    return null; // o un mensaje de carga
  }

  return (
    <div className="flex flex-col w-full h-full justify-start items-center p-4 bg-gray-800 ">
      <h1 className="text-3xl font-bold my-5">Renovar Suscripción</h1>

      {product ? (
        <ProductCard product={product} />
      ) : (
        <p className="text-white mt-4">Cargando producto...</p>
      )}
    </div>
  );
};

export default RenewSuscription;
