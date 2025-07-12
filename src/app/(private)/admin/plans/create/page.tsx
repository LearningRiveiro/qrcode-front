"use server";
import { fetchAllCompanies } from "@/actions/companies-action";
import { CreatePlanForm } from "@/components/plans/create-plan-form";

import React from "react";

const companies = await fetchAllCompanies();

const CreatePlanPage = async () => {
  return (
    <div>
      <CreatePlanForm companies={companies} />
    </div>
  );
};

export default CreatePlanPage;
