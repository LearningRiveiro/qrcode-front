import { fetchAllPlans } from "@/actions/plans-action";
import { getPhysicalProducts } from "@/actions/product-actions";
import { getCompanies } from "@/actions/qrcode-actions";
import { QrCodeForm } from "@/components/qrcodes/QrCodeForm";
import { Plan } from "@/lib/zod";
import React from "react";

const QrCodePageCreate = async () => {
  const companies = await getCompanies();

  const plans = await fetchAllPlans();

  const products = await getPhysicalProducts();

  const defaultPlan = plans.find(
    (plan: Plan) => plan.type === "ANUAL" && plan.companyId === null
  );

  return (
    <div className="flex  w-7/8 min-h-custom justify-center p-4 items-center ">
      <QrCodeForm
        companies={companies}
        plans={plans}
        products={products}
        defaultPlan={defaultPlan}
      />
    </div>
  );
};

export default QrCodePageCreate;
