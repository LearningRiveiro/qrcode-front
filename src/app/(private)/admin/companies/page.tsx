"use server";
import { fetchAllCompanies } from "@/actions/companies-action";
import Button from "@/components/button/Button";
import CompanyTable from "@/components/companies/company-table";

import React from "react";

const response = await fetchAllCompanies();

const Companies = async () => {
  if (!response.ok) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center">
        <h1 className="text-white text-2xl">{response.error}</h1>
      </div>
    );
  }
  return (
    <div className="w-full flex flex-col  ">
      <h1 className="text-3xl font-bold">Instituciones</h1>

      <Button
        title="Crear Institución"
        variant="primary"
        size="sm"
        href="/admin/companies/create"
        className="text-gray-400 hover:text-blue-500"
      />

      <CompanyTable companies={response.companies} />
    </div>
  );
};

export default Companies;
