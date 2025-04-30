import { fetchAllCompanies } from "@/actions/companies-action";
import Button from "@/components/button/Button";
import React from "react";

const Companies = async () => {
  const companies = await fetchAllCompanies();
  console.log(companies);
  return (
    <div className="">
      <h1 className="text-3xl font-bold">Companies</h1>

      <Button
        title="Create Company"
        variant="primary"
        size="sm"
        href="/admin/companies/create"
        className="text-gray-400 hover:text-blue-500"
      />
    </div>
  );
};

export default Companies;
