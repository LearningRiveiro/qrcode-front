import { getAllProducts } from "@/actions/product-actions";
import Button from "@/components/button/Button";
import AdminProductsTable from "@/components/product/AdminProductTable";
import { Product } from "@/lib/interfaces";
import React from "react";

const Productspage = async () => {
  const products: Product[] = await getAllProducts();

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold  text-center">Products</h1>
      <div className="flex justify-center lg:justify-end ">
        <Button
          title="Create Product"
          type="button"
          href="/admin/products/create"
          size="md"
        />
      </div>

      <AdminProductsTable products={products} />
    </div>
  );
};

export default Productspage;
