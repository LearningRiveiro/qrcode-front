import { findProductById } from "@/actions/product-actions";
import { EditProductForm } from "@/components/product/EditProductForm";

import React from "react";

interface EditProductPageProps {
  params: { id: string };
}

const EditProductPage = async ({ params }: EditProductPageProps) => {
  const { id } = await params;

  const product = await findProductById(id);

  return (
    <div className="flex flex-col w-full h-full justify-center items-center bg-gray-800">
      <EditProductForm product={product} />
    </div>
  );
};

export default EditProductPage;
