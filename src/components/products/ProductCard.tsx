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
      className="flex flex-col items-center justify-start min-w-[400px] md:min-w-[300px] pt-3 border-2 border-gray-500 rounded-lg shadow-lg shadow-gray-500/50"
    >
      <Link href={`/products/${product.slug}?origin=/`}>
        {!product.imageUrl && <BsQrCode size={150} />}
        {product.imageUrl && (
          <Image
            src={product.imageUrl}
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
      <h2 className="text-center text-md font-bold mt-2">{product.name}</h2>
      <h3 className="text-center text-md text-gray-400 font-bold mt-2">
        $ {product.price}
      </h3>
      <div className="flex items-center justify-center mt-2">
        <Button size="sm" title="Agregar al carrito" onClick={handleClick} />
      </div>
    </div>
  );
};

export default ProductCard;
