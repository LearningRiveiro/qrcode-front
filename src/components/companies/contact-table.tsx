import { CompanyContact } from "@/lib/zod";
import React from "react";

const ContactTable = ({ contacts }: { contacts: CompanyContact[] }) => {
  return (
    <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto">
      <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
            Nombre
          </th>
          <th className=" px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
            email
          </th>
          <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
            Teléfono
          </th>
        </tr>
      </thead>
      <tbody className=" ">
        {contacts.map((contact, index) => (
          <tr
            key={contact.id}
            className={`${
              index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
            } py-2`}
          >
            <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
              {contact.name}
            </td>
            <td>{contact.email}</td>
            <td>{contact.phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ContactTable;
