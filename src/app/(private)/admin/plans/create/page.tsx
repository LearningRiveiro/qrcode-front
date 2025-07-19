"use server";
import { fetchAllCompanies } from "@/actions/companies-action";
import { CreatePlanForm } from "@/components/plans/create-plan-form";

import React from "react";

const result = await fetchAllCompanies();

const companies = result.companies;

const CreatePlanPage = async () => {
  if (!result.ok) {
    return <div>Error al obtener empresas</div>;
  }
  return (
    <div>
      <CreatePlanForm companies={companies} />
    </div>
  );
};

export default CreatePlanPage;
