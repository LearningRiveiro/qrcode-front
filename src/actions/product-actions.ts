"use server";

import { getCookie } from "@/lib/helpers";
import { CartProduct } from "../store/cart-store";
import { revalidatePath } from "next/cache";
import { Product } from "@/lib/interfaces";
// import { revalidatePath } from "next/cache";

const BACK_URL =
  process.env.NEXT_PUBLIC_BACK_URL || "http://localhost:3001/api";

export const getProductBySlug = async (slug: string) => {
  const response = await fetch(`${BACK_URL}/products/${slug}`);
  if (!response.ok) {
    throw new Error("Product not found");
  }
  const product = await response.json();
  return product;
};

export const findProductById = async (id: string) => {
  const response = await fetch(`${BACK_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error("Product not found");
  }
  const product = await response.json();
  return product;
};

export const getAllProducts = async () => {
  const response = await fetch(`${BACK_URL}/products`);
  if (!response.ok) {
    throw new Error("Products not found");
  }
  const products = await response.json();
  return products;
};

export const getFeaturedProducts = async () => {
  const response = await fetch(`${BACK_URL}/products?isFeatured=true`);
  if (!response.ok) {
    throw new Error("Products not found");
  }
  const products: CartProduct[] = await response.json();
  return products;
};

export const getShippingProductPrice = async () => {
  const response = await fetch(`${BACK_URL}/products/shipping-price/cost`);
  if (!response.ok) {
    throw new Error("Products not found");
  }
  const product = await response.json();
  return product.price;
};

export const createProduct = async (formData: FormData) => {
  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/products`, {
    method: "POST",
    headers: {
      Cookie: `accessToken=${token}`,
    },
    body: formData,
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  revalidatePath("/admin/products/");
  return data;
};

export const updateProduct = async (id: string, formData: FormData) => {
  // formData.forEach((value, key) => {
  //   console.log(`${key}:`, value);
  //   console.log(typeof value);
  // });

  const token = await getCookie("accessToken");

  const response = await fetch(`${BACK_URL}/products/${id}`, {
    method: "PATCH", // Use PUT method for updates
    headers: {
      Cookie: `accessToken=${token}`,
    },
    body: formData,
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  revalidatePath("/admin/products/");
  return data;
};

export const deleteProduct = async (id: string) => {
  const token = await getCookie("accessToken");
  const response = await fetch(`${BACK_URL}/products/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    credentials: "include",
  });

  const data = await response.json();

  if (data.error) {
    return { error: data.message };
  }

  return data;
};

export const getProducts = async () => {
  //const response = await fetch(`${BACK_URL}/products?type=PHYSICAL`);
  const response = await fetch(`${BACK_URL}/products`);
  if (!response.ok) {
    throw new Error("Products not found");
  }
  const products: Product[] = await response.json();
  return products;
};

export const getProductByType = async (type: string) => {
  const response = await fetch(`${BACK_URL}/products/${type}`);
  if (!response.ok) {
    throw new Error("Product not found");
  }
  const product = await response.json();
  return product;
};
