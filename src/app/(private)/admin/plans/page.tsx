import { fetchAllPlans } from "@/actions/plans-action";
import React from "react";
import Button from "@/components/button/Button";
import PlansTable from "@/components/plans/plans-table";

const PlansPage = async () => {
  const plans = await fetchAllPlans();

  if (plans.error) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center">
        {plans.error}
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-3xl font-bold my-5">Plans</h1>

      <Button
        title="Create Plan"
        variant="primary"
        size="sm"
        href="/admin/plans/create"
        className="text-gray-400 hover:text-blue-500 "
      />
      <PlansTable plans={plans} />
    </div>
  );
};

export default PlansPage;
