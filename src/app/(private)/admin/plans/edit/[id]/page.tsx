import { fetchAllCompanies } from "@/actions/companies-action";
import { fetchPlanById } from "@/actions/plans-action";
import { EditPlanForm } from "@/components/plans/update-plan-form";
import React from "react";

interface EditPlansPageProps {
  params: { id: string };
}

const EditPlansPage = async ({ params }: EditPlansPageProps) => {
  const { id } = await params;

  const companies = await fetchAllCompanies();

  const plan = await fetchPlanById(id);
  return (
    <div>
      <EditPlanForm plan={plan} planId={id} companies={companies} />
    </div>
  );
};

export default EditPlansPage;
