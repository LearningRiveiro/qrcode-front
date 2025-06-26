// "use client"; // This directive makes the component a client component

// import React, { useEffect, useState } from "react";

// import Button from "../button/Button";
// import { Company } from "@/lib/zod";

// import Image from "next/image";
// import { Edit } from "lucide-react";
// import Link from "next/link";
// import { MdClose } from "react-icons/md";
// import ContactTable from "./contact-table";

// const CompanyTable = ({ companies }: { companies: Company[] }) => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filteredCompanies, setFilteredCompanies] =
//     useState<Company[]>(companies);

//   const [openCompanyId, setOpenCompanyId] = useState<string | null>(null);

//   const handleShow = (companyId: string) => {
//     setOpenCompanyId(openCompanyId === companyId ? null : companyId);
//   };

//   const [currentPage, setCurrentPage] = useState(1);
//   const companiesPerPage = Number(process.env.NEXT_PUBLIC_ITEMS_PER_PAGE) || 10;

//   const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const term = event.target.value;
//     setSearchTerm(term);
//   };

//   const clearSearch = () => {
//     setSearchTerm("");
//     setFilteredCompanies(companies);
//     setCurrentPage(1);
//   };

//   useEffect(() => {
//     const results = companies.filter((company) =>
//       // company.name.toLowerCase().includes(searchTerm.toLowerCase())
//       company.name.toLowerCase().startsWith(searchTerm.toLowerCase())
//     );
//     setFilteredCompanies(results);
//     setCurrentPage(1);
//   }, [searchTerm, companies]);

//   const indexOfLastCompany = currentPage * companiesPerPage;
//   const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
//   const currentCompanies = filteredCompanies.slice(
//     indexOfFirstCompany,
//     indexOfLastCompany
//   );

//   // Change page
//   const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

//   // Calculate total pages
//   const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);

//   return (
//     <div className="flex flex-col items-center  w-full sm:min-width-[400px]">
//       <div className="flex  items-center justify-center gap-5 w-full">
//         <input
//           type="text"
//           placeholder="Buscar institución..."
//           value={searchTerm}
//           onChange={handleSearch}
//           className="mt-5 block py-2 px-4 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-black mb-5 w-[350px]"
//         />

//         <Button
//           type="button"
//           title="Limpiar"
//           onClick={clearSearch}
//           variant="success"
//           size="md"
//           className=" "
//         />
//       </div>

//       <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto">
//         <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
//           <tr>
//             <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Nombre
//             </th>
//             <th className=" px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Dirección
//             </th>
//             <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Teléfono
//             </th>
//             <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Email
//             </th>
//             <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               contactos
//             </th>
//             <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               logo
//             </th>
//             <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Edit
//             </th>
//           </tr>
//         </thead>
//         <tbody className=" ">
//           {currentCompanies.map((company, index) => {
//             return (
//               <tr
//                 key={company.id}
//                 className={`${
//                   index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
//                 } py-2 hover:bg-slate-600 transition-colors duration-200`}
//               >
//                 <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
//                   {company.name}
//                 </td>
//                 <td>{company.address}</td>
//                 <td>{company.phone}</td>
//                 <td>{company.email}</td>
//                 <td>
//                   <Button
//                     title="info"
//                     variant="primary"
//                     onClick={() => handleShow(company.id)}
//                     size="sm"
//                     className="text-gray-400 hover:text-blue-500"
//                   />
//                   {openCompanyId === company.id && (
//                     <div className="  fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                       <div className="bg-slate-800 p-6 rounded-lg shadow-xl max-w-[50%]  max-h-[50%] h-full w-full flex flex-col justify-start items-center relative">
//                         <h2 className="text-xl text-center font-bold mb-4">
//                           Contactos
//                         </h2>

//                         {company.contacts && company.contacts.length === 0 && (
//                           <p className="text-center">No hay contactos</p>
//                         )}
//                         {/* {company.contacts &&
//                           company.contacts?.map((contact: CompanyContact) => (
//                             <div key={contact.id} className="flex gap-2 mt-2">
//                               <p>
//                                 {contact.name} - {contact.email} -{" "}
//                                 {contact.phone}
//                               </p>
//                             </div>
//                           ))} */}

//                         {company.contacts && company.contacts.length > 0 && (
//                           <ContactTable
//                             contacts={company.contacts}
//                             // companyId={company.id}
//                           />
//                         )}
//                         <div className="mt-4 flex justify-end space-x-2">
//                           {/* <button
//                             onClick={() => setOpenCompanyId(null)}
//                             className="px-4 py-2 bg-gray-300 rounded"
//                           >
//                             Cerrar
//                           </button> */}
//                           <Button
//                             // title="Volver"
//                             variant="secondary"
//                             onClick={() => setOpenCompanyId(null)}
//                             size="sm"
//                             className="text-gray-400 hover:text-blue-500 absolute top-0 right-4"
//                           >
//                             <MdClose size={20} color="white" />
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </td>
//                 {/* <td>{company.contacts}</td> */}
//                 <td className="  text-center p-2 rounded-md">
//                   {company.logoUrl && (
//                     <Image
//                       width={150}
//                       height={50}
//                       src={company.logoUrl}
//                       alt="Logo"
//                       className=" w-[150px] h-[50px] object-contain mx-left bg-slate-100"
//                     />
//                   )}
//                 </td>
//                 <td>
//                   <Link
//                     href={`/admin/companies/edit/${company.id}`}
//                     className="text-gray-400 hover:text-blue-500"
//                   >
//                     <Edit size={20} />
//                   </Link>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>

//       <div className="flex justify-center mt-4">
//         <Button
//           type="button"
//           title="Previous"
//           size="full"
//           variant={currentPage === 1 ? "disabled" : "primary"}
//           onClick={() => paginate(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="mx-2"
//           // className={`mx-1 px-3 py-1 rounded ${
//           //   currentPage === 1 ? "cursor-not-allowed" : "cursor-pointer"
//           // }`}
//         />

//         <Button
//           type="button"
//           title="Next"
//           size="full"
//           variant={currentPage === totalPages ? "disabled" : "primary"}
//           onClick={() => paginate(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className="mx-2"
//           // className={`mx-1 px-3 py-1 rounded ${
//           //   currentPage === totalPages ? "cursor-not-allowed" : "cursor-pointer"
//           // }`}
//         />
//       </div>
//     </div>
//   );
// };

// export default CompanyTable;

"use client"; // This directive makes the component a client component

import type React from "react";
import { useEffect, useState } from "react";

import Button from "../button/Button";
import type { Company } from "@/lib/zod"; // Assuming this path and type are correct

import Image from "next/image";
import { Edit } from "lucide-react";
import Link from "next/link";
import { MdClose } from "react-icons/md";
import ContactTable from "./contact-table"; // Assuming this path and component are correct

const CompanyTable = ({ companies }: { companies: Company[] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCompanies, setFilteredCompanies] =
    useState<Company[]>(companies);

  const [openCompanyId, setOpenCompanyId] = useState<string | null>(null);

  const handleShow = (companyId: string) => {
    setOpenCompanyId(openCompanyId === companyId ? null : companyId);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = Number(process.env.NEXT_PUBLIC_ITEMS_PER_PAGE) || 10;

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
    <div className="flex flex-col items-center w-full sm:min-width-[400px]">
      <div className="flex items-center justify-center gap-5 w-full">
        <input
          type="text"
          placeholder="Buscar institución..."
          value={searchTerm}
          onChange={handleSearch}
          className="mt-5 block py-2 px-4 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-black mb-5 w-[350px] max-w-full"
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

      {/* Tabla para desktop */}
      <div className="hidden md:block w-full overflow-x-auto">
        <table className="w-full bg-slate-800 shadow-md rounded-lg">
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
                Contactos
              </th>
              <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                Logo
              </th>
              <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                Editar
              </th>
            </tr>
          </thead>
          <tbody>
            {currentCompanies.map((company, index) => {
              return (
                <tr
                  key={company.id}
                  className={`${
                    index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
                  } py-2 hover:bg-slate-600 transition-colors duration-200 text-gray-200`}
                >
                  <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
                    {company.name}
                  </td>
                  <td>{company.address}</td>
                  <td>{company.phone}</td>
                  <td>{company.email}</td>
                  <td>
                    <Button
                      title="info"
                      variant="primary"
                      onClick={() => handleShow(company.id)}
                      size="sm"
                      className="text-gray-400 hover:text-blue-500"
                    />
                    {openCompanyId === company.id && (
                      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-slate-800 p-6 rounded-lg shadow-xl max-w-[50%] max-h-[50%] h-full w-full flex flex-col justify-start items-center relative">
                          <h2 className="text-xl text-center font-bold mb-4 text-white">
                            Contactos
                          </h2>

                          {company.contacts &&
                            company.contacts.length === 0 && (
                              <p className="text-center text-gray-300">
                                No hay contactos
                              </p>
                            )}

                          {company.contacts && company.contacts.length > 0 && (
                            <ContactTable contacts={company.contacts} />
                          )}
                          <div className="mt-4 flex justify-end space-x-2">
                            <Button
                              variant="secondary"
                              onClick={() => setOpenCompanyId(null)}
                              size="sm"
                              className="text-gray-400 hover:text-blue-500 absolute top-0 right-4"
                            >
                              <MdClose size={20} color="white" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="text-center p-2 rounded-md">
                    {company.logoUrl && (
                      <Image
                        width={150}
                        height={50}
                        src={company.logoUrl || "/placeholder.svg"}
                        alt="Logo"
                        className="w-[150px] h-[50px] object-contain mx-left bg-slate-100"
                      />
                    )}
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
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Tarjetas para mobile */}
      <div className="block md:hidden w-full space-y-4">
        {currentCompanies.map((company) => (
          <div
            key={company.id}
            className="bg-slate-800 rounded-lg p-4 shadow-md border border-slate-700 text-gray-200"
          >
            <div className="flex items-start gap-4 mb-3">
              {company.logoUrl && (
                <div className="flex-shrink-0">
                  <Image
                    width={80}
                    height={80}
                    src={company.logoUrl || "/placeholder.svg"}
                    alt="Logo"
                    className="w-20 h-20 object-contain rounded bg-slate-100 p-1"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white truncate">
                  {company.name}
                </h3>
                <p className="text-sm text-gray-300">{company.address}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 mb-4 text-sm">
              <div>
                <span className="text-gray-400">Teléfono:</span>
                <p className="text-white font-medium">{company.phone}</p>
              </div>
              <div>
                <span className="text-gray-400">Email:</span>
                <p className="text-white font-medium">{company.email}</p>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-3 border-t border-slate-700">
              <Button
                title="Contactos"
                variant="primary"
                onClick={() => handleShow(company.id)}
                size="sm"
                className="flex items-center gap-2 text-gray-400 hover:text-blue-500 transition-colors"
              />
              <Link
                href={`/admin/companies/edit/${company.id}`}
                className="flex items-center gap-2 text-gray-400 hover:text-blue-500 transition-colors"
                title="Editar"
              >
                <Edit size={20} />
                <span className="text-sm">Editar</span>
              </Link>
            </div>

            {openCompanyId === company.id && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-slate-800 p-6 rounded-lg shadow-xl max-w-full md:max-w-[50%] max-h-[90%] h-auto w-full flex flex-col justify-start items-center relative overflow-y-auto">
                  <h2 className="text-xl text-center font-bold mb-4 text-white">
                    Contactos
                  </h2>

                  {company.contacts && company.contacts.length === 0 && (
                    <p className="text-center text-gray-300">
                      No hay contactos
                    </p>
                  )}

                  {company.contacts && company.contacts.length > 0 && (
                    <ContactTable contacts={company.contacts} />
                  )}
                  <div className="mt-4 flex justify-end space-x-2">
                    <Button
                      variant="secondary"
                      onClick={() => setOpenCompanyId(null)}
                      size="sm"
                      className="text-gray-400 hover:text-blue-500 absolute top-2 right-2"
                    >
                      <MdClose size={20} color="white" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-4">
        <Button
          type="button"
          title="Anterior"
          size="sm"
          variant={currentPage === 1 ? "disabled" : "primary"}
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className="mx-2"
        />

        <span className="text-white p-2">
          Página {currentPage} de {totalPages}
        </span>

        <Button
          type="button"
          title="Siguiente"
          size="sm"
          variant={currentPage === totalPages ? "disabled" : "primary"}
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="mx-2"
        />
      </div>
    </div>
  );
};

export default CompanyTable;
