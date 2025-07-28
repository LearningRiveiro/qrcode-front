import { fetchAllPlans } from "@/actions/plans-action";
import { getPhysicalProducts } from "@/actions/product-actions";
import { getCompanies } from "@/actions/qrcode-actions";
import { CreateOrderForm } from "@/components/order/CreateOrderForm";
import React from "react";

const CreateOrderPage = async () => {
  const companies = await getCompanies();

  console.log(companies);

  const plans = await fetchAllPlans();

  const products = await getPhysicalProducts();

  return (
    <div className="flex flex-col h-full  justify-center p-4 items-center ">
      <CreateOrderForm
        companies={companies}
        plans={plans}
        products={products}
      />
    </div>
  );
};

export default CreateOrderPage;
