"use client"; // This directive makes the component a client component

import React, { useEffect, useState } from "react";
import { CircleCheck, CircleMinus } from "lucide-react";

import Button from "../button/Button";
import { Country } from "@/lib/zod";
import { toggleCountry } from "@/actions/countries-actions";

const CountryTable = ({ countries }: { countries: Country[] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCountries, setFilteredCountries] =
    useState<Country[]>(countries);

  const [currentPage, setCurrentPage] = useState(1);
  const countriesPerPage = 10;

  // const handleToggle = async (id: string) => {
  //   console.log("click");
  //   await toggleCountry(id);
  // };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setFilteredCountries(countries);
    setCurrentPage(1);
  };

  useEffect(() => {
    const results = countries.filter((country) =>
      // country.name.toLowerCase().includes(searchTerm.toLowerCase())
      country.name.toLowerCase().startsWith(searchTerm.toLowerCase())
    );
    setFilteredCountries(results);
    setCurrentPage(1);
  }, [searchTerm, countries]);

  const handleToggle = async (id: string) => {
    console.log("click");
    try {
      const response = await toggleCountry(id);

      const updatedCountry = response.country;

      console.log("*****************");
      console.log(updatedCountry);

      // Update the local state to reflect the change
      // setFilteredCountries((prev) =>
      //   prev.map((country) =>
      //     country.id === id
      //       ? { ...country, active: updatedCountry.active }
      //       : country
      //   )
      // );
      countries.map((country) =>
        country.id === id
          ? (country.active = updatedCountry.active)
          : country.active
      );
    } catch (error) {
      console.error("Error toggling country:", error);
    }
  };

  const indexOfLastCountry = currentPage * countriesPerPage;
  const indexOfFirstCountry = indexOfLastCountry - countriesPerPage;
  const currentCountries = filteredCountries.slice(
    indexOfFirstCountry,
    indexOfLastCountry
  );

  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  // Calculate total pages
  const totalPages = Math.ceil(filteredCountries.length / countriesPerPage);

  return (
    <div className="flex flex-col items-center max-w-lg w-full md:min-width-[400px]">
      <input
        type="text"
        placeholder="Search countries..."
        value={searchTerm}
        onChange={handleSearch}
        className="mt-5 block w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-black mb-5 max-w-sm"
      />

      <Button
        type="button"
        title="Limpiar"
        onClick={clearSearch}
        variant="success"
        size="md"
        className="mt-0 mb-4 "
      />

      <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto">
        <thead className="bg-gray-600 ">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              País
            </th>
            <th className=" px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              AB
            </th>
            <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              Código
            </th>
            <th className="px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
              Activo
            </th>
          </tr>
        </thead>
        <tbody className=" ">
          {currentCountries.map((country, index) => (
            <tr
              key={country.id}
              className={index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"}
            >
              <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
                {country.name}
              </td>
              <td>{country.code}</td>
              <td>{country.phoneCode}</td>
              <td
                className="pl-4 py-0 whitespace-nowrap cursor-pointer"
                onClick={() => handleToggle(country.id)}
              >
                <span>
                  {country.active ? (
                    <CircleCheck color="green" />
                  ) : (
                    <CircleMinus color="red" />
                  )}
                </span>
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

export default CountryTable;
