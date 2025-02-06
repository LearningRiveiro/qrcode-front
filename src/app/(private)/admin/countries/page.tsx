"use client"; // This directive makes the component a client component

import { fetchAllCountries } from "@/actions/countries-actions";
import CountryTable from "@/components/countries/country-table";
import { Country } from "@/lib/zod";
import React, { useEffect, useState } from "react";

const CountriesPage = () => {
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    const fetchCountries = async () => {
      const data = await fetchAllCountries();
      setCountries(data);
    };

    fetchCountries();
  }, []);

  return (
    <div className="w- flex flex-col items-center bg-slate-300">
      <CountryTable countries={countries} />
    </div>
  );
};

export default CountriesPage;
