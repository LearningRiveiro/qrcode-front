import { fetchAllPlans } from "@/actions/plans-action";
import { getProducts } from "@/actions/product-actions";
import { getCompanies } from "@/actions/qrcode-actions";
import { CreateOrderForm } from "@/components/order/CreateOrderForm";
import { Product } from "@/lib/interfaces";
import { Plan } from "@/lib/zod";
import React from "react";

const CreateOrderPage = async () => {
  const companies = await getCompanies();

  const plans = await fetchAllPlans();

  const filteredPlans = plans.filter(
    (plan: Plan) => plan.type !== "SUSCRIPTION"
  );

  const products = await getProducts();
  const filteredProducts = products.filter(
    (product: Product) => product.type !== "SUSCRIPTION"
  );

  return (
    <div className="flex flex-col h-full  w-full  justify-start md:justify-center  items-center min-h-[700px]">
      <CreateOrderForm
        companies={companies}
        plans={filteredPlans}
        products={filteredProducts}
      />
    </div>
  );
};

export default CreateOrderPage;
