//import { EditCompanyForm } from "@/components/companies/edit-company-form";
import { findCompanyById } from "@/actions/companies-action";
import { EditCompanyForm } from "@/components/companies/edit-company-form";
import React from "react";

interface EditCompanyPageProps {
  params: { id: string };
}

const CompanyEdit = async ({ params }: EditCompanyPageProps) => {
  const { id } = await params;

  const response = await findCompanyById(id);
  if (!response.ok) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center">
        <h1 className="text-white text-2xl">{response.error}</h1>
      </div>
    );
  }

  return (
    <div>
      <EditCompanyForm company={response.company} />

      {/* <h1>Edit Companies</h1>
      {JSON.stringify(response.company)} */}
    </div>
  );
};

export default CompanyEdit;
