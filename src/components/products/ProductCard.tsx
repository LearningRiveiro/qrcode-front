"use client";

import { CartProduct, useCartStore } from "@/store/cart-store";
import { BsQrCode } from "react-icons/bs";
import Image from "next/image";
import Link from "next/link";
import Swal from "sweetalert2";
import Button from "../button/Button";

interface ProductCardProps {
  product: CartProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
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
    <div className="flex flex-col items-center justify-start min-w-[350px] lg:min-w-[350px] pt-3 border-2 border-gray-300 rounded-lg shadow-lg shadow-gray-300/50 bg-white">
      {/* Imagen */}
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

      {/* Nombre */}
      <h2 className="text-center text-md font-bold mt-2">{product.name}</h2>

      {/* Concepto */}
      {product.description && (
        <p className="text-center text-sm text-gray-500 mt-1 px-2">
          {product.description}
        </p>
      )}

      {/* Precio */}
      <div className="text-center text-sm font-bold mt-2">
        {product.isOnSale && product.discount ? (
          <div className="flex items-center justify-center gap-2">
            <span className="text-xl font-medium text-blue-600">
              ${Math.round(product.price * (1 - product.discount / 100))}
            </span>
            <span className="text-gray-400 line-through text-lg">
              ${product.price}
            </span>
          </div>
        ) : (
          <span className="text-xl font-medium text-blue-600">
            ${product.price}
          </span>
        )}
      </div>

      {/* Botón Agregar al carrito */}
      {!hasSuscription && (
        <div className="flex items-center justify-center mt-3 mb-2">
          <Button size="sm" title="Agregar al carrito" onClick={handleClick} />
        </div>
      )}

      {/* Mensaje si ya hay suscripción en el carrito */}
      {hasSuscription && product.type === "SUSCRIPTION" && (
        <div className="flex items-center justify-center my-2">
          <p className="text-red-500 text-sm text-center">
            La renovación ya está en el carrito
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
