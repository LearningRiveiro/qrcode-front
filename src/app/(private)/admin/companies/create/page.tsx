import { fetchActiveCountries } from "@/actions/countries-actions";
import { CreateCompanyForm } from "@/components/companies/create-company-form";
import React from "react";

const CompanyCreate = async () => {
  const countries = await fetchActiveCountries();
  return (
    <div>
      <CreateCompanyForm countries={countries} />
    </div>
  );
};

export default CompanyCreate;
