import { fetchAllPlans } from "@/actions/plans-action";
import { getProducts } from "@/actions/product-actions";
import { getCompanies } from "@/actions/qrcode-actions";
import { CreateOrderSuscriptionForm } from "@/components/order/CreateOrderSuscriptionForm ";
import { Product } from "@/lib/interfaces";

import React from "react";

const CreateOrderCompanySuscription = async () => {
  const companies = await getCompanies();

  const plans = await fetchAllPlans();
  // const filteredPlans = plans.filter(
  //   (plan: Plan) => plan.type === "SUSCRIPTION"
  // );

  const products = await getProducts();

  const filteredProducts = products.filter(
    (product: Product) => product.type === "SUSCRIPTION"
  );

  return (
    <div className="flex flex-col h-full w-full min-h-[700px] justify-start md:justify-center p-4 items-center ">
      <CreateOrderSuscriptionForm
        companies={companies}
        plans={plans}
        products={filteredProducts}
      />
    </div>
  );
};

export default CreateOrderCompanySuscription;
