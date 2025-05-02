import { Plan } from "@/lib/zod";
import { Edit } from "lucide-react";
import Link from "next/link";
import React from "react";

const PlansTable = ({ plans }: { plans: Plan[] }) => {
  return (
    <div className="flex flex-col items-center  w-full sm:min-width-[400px]">
      <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto md:min-w-[400px] max-w-lg">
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
              Edit
            </th>
          </tr>
        </thead>
        <tbody className=" ">
          {plans.map((plan, index) => (
            <tr
              key={plan.id}
              className={`${
                index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
              } py-2`}
            >
              <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
                {plan.type}
              </td>
              <td>{plan.price}</td>
              <td>{plan.expires}</td>
              <td>
                <Link
                  href={`/admin/plans/edit/${plan.id}`}
                  className="text-gray-400 hover:text-blue-500"
                >
                  <Edit size={20} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PlansTable;
