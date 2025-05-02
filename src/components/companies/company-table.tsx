"use client"; // This directive makes the component a client component

import React, { useEffect, useState } from "react";

import Button from "../button/Button";
import { Company } from "@/lib/zod";

import Image from "next/image";
import { Edit } from "lucide-react";
import Link from "next/link";

const CompanyTable = ({ companies }: { companies: Company[] }) => {
  // const [companies, setCompanies] = useState<Company[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCompanies, setFilteredCompanies] =
    useState<Company[]>(companies);

  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 10;

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setFilteredCompanies(companies);
    setCurrentPage(1);
  };

  useEffect(() => {
    const results = companies.filter((company) =>
      // company.name.toLowerCase().includes(searchTerm.toLowerCase())
      company.name.toLowerCase().startsWith(searchTerm.toLowerCase())
    );
    setFilteredCompanies(results);
    setCurrentPage(1);
  }, [searchTerm, companies]);

  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
  const currentCompanies = filteredCompanies.slice(
    indexOfFirstCompany,
    indexOfLastCompany
  );

  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  // Calculate total pages
  const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);

  return (
    <div className="flex flex-col items-center  w-full sm:min-width-[400px]">
      <div className="flex  items-center justify-center gap-5 w-full">
        <input
          type="text"
          placeholder="Buscar institución..."
          value={searchTerm}
          onChange={handleSearch}
          className="mt-5 block py-2 px-4 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-black mb-5 w-[350px]"
        />

        <Button
          type="button"
          title="Limpiar"
          onClick={clearSearch}
          variant="success"
          size="md"
          className=" "
        />
      </div>

      <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              Nombre
            </th>
            <th className=" px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              Dirección
            </th>
            <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              Teléfono
            </th>
            <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              Email
            </th>
            <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              contactos
            </th>
            <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              logo
            </th>
            <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              Edit
            </th>
          </tr>
        </thead>
        <tbody className=" ">
          {currentCompanies.map((company, index) => (
            <tr
              key={company.id}
              className={`${
                index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
              } py-2`}
            >
              <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
                {company.name}
              </td>
              <td>{company.address}</td>
              <td>{company.phone}</td>
              <td>{company.email}</td>
              <td>{company.contacts}</td>
              <td className="  text-center p-2 rounded-md">
                <Image
                  width={100}
                  height={32}
                  src={company.logoUrl || ""}
                  alt="Logo"
                  className="w-[100px] h-[32px]   mx-left bg-slate-100"
                />
              </td>
              <td>
                <Link
                  href={`/admin/companies/edit/${company.id}`}
                  className="text-gray-400 hover:text-blue-500"
                >
                  <Edit size={20} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-center mt-4">
        <Button
          type="button"
          title="Previous"
          size="full"
          variant={currentPage === 1 ? "disabled" : "primary"}
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className="mx-2"
          // className={`mx-1 px-3 py-1 rounded ${
          //   currentPage === 1 ? "cursor-not-allowed" : "cursor-pointer"
          // }`}
        />

        <Button
          type="button"
          title="Next"
          size="full"
          variant={currentPage === totalPages ? "disabled" : "primary"}
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="mx-2"
          // className={`mx-1 px-3 py-1 rounded ${
          //   currentPage === totalPages ? "cursor-not-allowed" : "cursor-pointer"
          // }`}
        />
      </div>
    </div>
  );
};

export default CompanyTable;
