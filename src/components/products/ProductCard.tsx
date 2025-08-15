"use client";
import { CartProduct, useCartStore } from "@/store/cart-store";
//import Button from "./button/Button";
import { BsQrCode } from "react-icons/bs";
import Image from "next/image";
import Link from "next/link";
import Swal from "sweetalert2";
import Button from "../button/Button";

const ProductCard = ({ product }: { product: CartProduct }) => {
  //const addProductTocart = useCartStore((state) => state.addProductTocart);
  const addProductTocart = useCartStore((state) => state.addProductTocart);
  const cart = useCartStore((state) => state.cart);

  const hasSuscription = cart.some((item) => item.type === "SUSCRIPTION");

  const handleClick = () => {
    addProductTocart({ ...product, quantity: 1 });
    Swal.fire({
      title: `Se ha agregado al carrito`,
      html: `<b>${product.name}</b>`,
      icon: "success",
      width: "350px",
      timer: 2000,
      customClass: {
        popup: "w-[350px] mx-auto m-0",
      },
    });
  };

  return (
    <div
      key={product.id}
      className="flex flex-col items-center justify-start min-w-[350px] lg:min-w-[350px] pt-3 border-2 border-gray-500 rounded-lg shadow-lg shadow-gray-500/50"
    >
      <div className="flex justify-center items-center min-h-[200px] w-full">
        <Link href={`/products/${product.slug}?origin=/`}>
          {!product.image && <BsQrCode size={150} />}
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              width={160}
              height={160}
              style={{
                objectFit: "cover",
                objectPosition: "center",
                borderRadius: "8px",
              }}
              priority
            />
          )}
        </Link>
      </div>
      <h2 className="text-center text-md font-bold mt-2">{product.name}</h2>
      <div className="text-center text-sm text-gray-400 font-bold mt-2">
        {product.isOnSale && product.discount ? (
          <>
            <span className="text-xl font-medium mr-5 text-bold">
              ${product.price * (1 - product.discount / 100)}
            </span>
            <span className="text-gray-500 line-through text-xl">
              ${product.price}
            </span>
          </>
        ) : (
          <span className="text-xl font-medium">${product.price}</span>
        )}
      </div>
      {!hasSuscription && (
        <div className="flex items-center justify-center mt-2">
          <Button size="sm" title="Agregar al carrito" onClick={handleClick} />
        </div>
      )}
      {hasSuscription && product.type === "SUSCRIPTION" && (
        <div className="flex items-center justify-center my-2">
          <p className="text-red-500 text-sm">
            La renovación ya esta en el carrito
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
