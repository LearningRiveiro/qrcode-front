// "use client";

// import { Plan } from "@/lib/zod";
// import { MdDeleteOutline, MdEditSquare } from "react-icons/md";
// import Link from "next/link";
// import React from "react";

// const PlansTable = ({ plans }: { plans: Plan[] }) => {
//   const handleDelete = (id: string) => {
//     console.log(id);
//   };
//   return (
//     <div className="flex flex-col items-center  w-full sm:min-width-[400px]">
//       <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto md:min-w-[400px] max-w-lg">
//         <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
//           <tr>
//             <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Type
//             </th>
//             <th className=" px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Price
//             </th>
//             <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Expires
//             </th>
//             <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//               Acciones
//             </th>
//           </tr>
//         </thead>
//         <tbody className=" ">
//           {plans.map((plan, index) => (
//             <tr
//               key={plan.id}
//               className={`${
//                 index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
//               } py-2 hover:bg-slate-600 transition-colors duration-200`}
//             >
//               <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
//                 {plan.type}
//               </td>
//               <td>{plan.price}</td>
//               <td>{plan.expires}</td>
//               <td className="p-4 flex gap-5 items-center h-full">
//                 <Link
//                   href={`/admin/plans/edit/${plan.id}`}
//                   className="text-gray-400 hover:text-blue-500"
//                 >
//                   <MdEditSquare size={25} />
//                 </Link>
//                 <button
//                   className="text-gray-400 hover:text-red-500"
//                   //   className="bg-red-500 text-white px-2 py-1 rounded"
//                   onClick={() => handleDelete(plan.id)}
//                   title="Eliminar"
//                 >
//                   <MdDeleteOutline size={25} />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default PlansTable;

"use client";

import type { Plan } from "@/lib/zod"; // Assuming Plan type is defined here
import { MdDeleteOutline, MdEditSquare } from "react-icons/md";
import Link from "next/link";

const PlansTable = ({ plans }: { plans: Plan[] }) => {
  const handleDelete = (id: string) => {
    console.log(id);
    // Implement your delete logic here, e.g., call an API
  };

  return (
    <div className="flex flex-col  justify-start w-full h-full sm:min-width-[400px]">
      {/* Tabla para desktop */}
      <div className="hidden md:block w-full overflow-x-auto flex-justity-center">
        <table className="w-full bg-slate-800 shadow-md rounded-lg md:min-w-[400px] max-w-lg mx-auto">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                Type
              </th>
              <th className=" px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                Price
              </th>
              <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                Expires
              </th>
              <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan, index) => (
              <tr
                key={plan.id}
                className={`${
                  index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
                } py-2 hover:bg-slate-600 transition-colors duration-200 text-gray-200`}
              >
                <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
                  {plan.type}
                </td>
                <td>{plan.price}</td>
                <td>{plan.expires}</td>
                <td className="p-4 flex gap-5 items-center h-full">
                  <Link
                    href={`/admin/plans/edit/${plan.id}`}
                    className="text-gray-400 hover:text-blue-500"
                    title="Editar"
                  >
                    <MdEditSquare size={25} />
                  </Link>
                  <button
                    className="text-gray-400 hover:text-red-500"
                    onClick={() => handleDelete(plan.id)}
                    title="Eliminar"
                  >
                    <MdDeleteOutline size={25} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tarjetas para mobile */}
      <div className="block md:hidden w-full space-y-4 max-w-md  mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-slate-800 rounded-lg p-4 shadow-md border border-slate-700 text-gray-200"
          >
            <div className="mb-3">
              <h3 className="text-lg font-semibold text-white">{plan.type}</h3>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
              <div>
                <span className="text-gray-400">Precio:</span>
                <p className="text-white font-medium">{plan.price}</p>
              </div>
              <div>
                <span className="text-gray-400">Expira:</span>
                <p className="text-white font-medium">{plan.expires}</p>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-3 border-t border-slate-700">
              <Link
                href={`/admin/plans/edit/${plan.id}`}
                className="flex items-center gap-2 text-gray-400 hover:text-blue-500 transition-colors"
                title="Editar"
              >
                <MdEditSquare size={20} />
                <span className="text-sm">Editar</span>
              </Link>
              <button
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors"
                onClick={() => handleDelete(plan.id)}
                title="Eliminar"
              >
                <MdDeleteOutline size={20} />
                <span className="text-sm">Eliminar</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {plans.length === 0 && (
        <p className="text-center text-gray-300 mt-4">
          No hay planes para mostrar.
        </p>
      )}
    </div>
  );
};

export default PlansTable;
