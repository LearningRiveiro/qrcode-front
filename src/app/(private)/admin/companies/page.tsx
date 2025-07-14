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
      setLoading(true); // Por si querés reutilizar el mismo fetch en otra parte

      const result = await fetchAllCompanies();

      if (result.ok) {
        setCompanies(result.companies);
        setError(null);
      } else {
        setError(result.message || "Error al cargar empresas");
      }

      setLoading(false);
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
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold  text-center">Instituciones</h1>
      <div className="flex justify-center lg:justify-end ">
        <Button
          title="Crear Institución"
          variant="primary"
          size="md"
          href="/admin/companies/create"
        />
      </div>

      <CompanyTable companies={companies} />
    </div>
  );
};

export default Companies;
