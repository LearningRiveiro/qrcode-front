"use client";
import { useEffect, useState } from "react";
import Button from "@/components/button/Button";
import CompanyTable from "@/components/companies/company-table";
import { fetchAllCompanies } from "@/actions/companies-action";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchAllCompanies();

        if (!data.ok) {
          throw new Error(data.error || "Failed to fetch companies");
        }

        setCompanies(data.companies);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center">
        <h1 className="text-white text-2xl">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center">
        <h1 className="text-white text-2xl">{error}</h1>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col">
      <h1 className="text-3xl font-bold text-center">Instituciones</h1>

      <Button
        title="Crear Institución"
        variant="primary"
        size="sm"
        href="/admin/companies/create"
        className="text-gray-400 hover:text-blue-500"
      />

      <CompanyTable companies={companies} />
    </div>
  );
};

export default Companies;
