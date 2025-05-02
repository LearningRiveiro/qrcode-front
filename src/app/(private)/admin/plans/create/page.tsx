"use server";
import { CreatePlanForm } from "@/components/plans/create-plan-form";

import React from "react";

const CreatePlanPage = async () => {
  return (
    <div>
      <CreatePlanForm />
    </div>
  );
};

export default CreatePlanPage;
