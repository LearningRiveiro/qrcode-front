import { getAllProducts } from "@/actions/product-actions";
import Button from "@/components/button/Button";
import AdminProductsTable from "@/components/prduct/AdminProductTable";
import { Product } from "@/lib/interfaces";
import React from "react";

const Productspage = async () => {
  const products: Product[] = await getAllProducts();
  console.log(products);

  return (
    <div>
      <h1 className="text-3xl font-bold  text-center">Products</h1>
      <Button
        title="Create Product"
        type="button"
        href="/admin/products/create"
        size="sm"
        className="text-gray-400 hover:text-blue-500"
      />
      <AdminProductsTable products={products} />
    </div>
  );
};

export default Productspage;
