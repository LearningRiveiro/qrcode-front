import { fetchAllPlans } from "@/actions/plans-action";
import React from "react";
import Button from "@/components/button/Button";
import PlansTable from "@/components/plans/plans-table";

const PlansPage = async () => {
  const plans = await fetchAllPlans();

  console.log(plans);

  if (plans.error) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center">
        {plans.error}
      </div>
    );
  }

  return (
    <div className="container mx-auto ">
      <h1 className="text-3xl font-bold  text-center">Planes</h1>
      <div className="flex justify-center my-5  ">
        <Button
          title="Create Plan"
          variant="primary"
          size="md"
          href="/admin/plans/create"
        />
      </div>
      <PlansTable plans={plans} />
    </div>
  );
};

export default PlansPage;
