// import { CompanyContact } from "@/lib/zod";
// import React from "react";

// const ContactTable = ({ contacts }: { contacts: CompanyContact[] }) => {
//   return (
//     <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto">
//       <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
//         <tr>
//           <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//             Nombre
//           </th>
//           <th className=" px-2 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//             email
//           </th>
//           <th className=" py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
//             Teléfono
//           </th>
//         </tr>
//       </thead>
//       <tbody className=" ">
//         {contacts.map((contact, index) => (
//           <tr
//             key={contact.id}
//             className={`${
//               index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
//             } py-2`}
//           >
//             <td className="pl-4 py-3 whitespace-nowrap w-[220px]">
//               {contact.name}
//             </td>
//             <td>{contact.email}</td>
//             <td>{contact.phone}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default ContactTable;

"use client";
import { Edit, Trash2 } from "lucide-react"; // Using Lucide React for icons
import Link from "next/link";
import type { CompanyContact } from "@/lib/zod"; // Assuming CompanyContact is defined here

interface ContactTableProps {
  contacts: CompanyContact[];
  // companyId?: string; // Uncomment if you need companyId for actions
}

const ContactTable = ({ contacts }: ContactTableProps) => {
  // You might want to add search/pagination for contacts if the list is long
  // For now, we'll just display them.

  return (
    <div className="w-full">
      {/* Tabla para desktop */}
      <div className="hidden md:block w-full overflow-x-auto">
        <table className="w-full bg-slate-700 shadow-md rounded-lg text-gray-200">
          <thead className="text-xs text-gray-100 uppercase bg-gray-600">
            <tr>
              <th className="px-4 py-3 text-left font-bold">Nombre</th>
              <th className="px-2 py-3 text-left font-bold">Email</th>
              <th className="px-2 py-3 text-left font-bold">Teléfono</th>
              <th className="px-2 py-3 text-left font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact, idx) => (
              <tr
                key={contact.id}
                className={`${
                  idx % 2 === 0 ? "bg-slate-700" : "bg-slate-600"
                } hover:bg-slate-500 transition-colors duration-200`}
              >
                <td className="p-2">{contact.name}</td>
                <td className="p-2">{contact.email}</td>
                <td className="p-2">{contact.phone}</td>
                <td className="p-2 flex gap-3 items-center">
                  {/* Example actions, adjust href and onClick as needed */}
                  <Link
                    href={`/admin/contacts/edit/${contact.id}`} // Adjust path as per your routing
                    className="text-gray-400 hover:text-blue-400"
                    title="Editar contacto"
                  >
                    <Edit size={18} />
                  </Link>
                  <button
                    className="text-gray-400 hover:text-red-400"
                    // onClick={() => onDeleteContact(contact.id)} // Implement onDeleteContact
                    title="Eliminar contacto"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tarjetas para mobile */}
      <div className="block md:hidden w-full space-y-3">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className="bg-slate-700 rounded-lg p-4 shadow-md border border-slate-600 text-gray-200"
          >
            <div className="mb-3">
              <h3 className="text-lg font-semibold text-white">
                {contact.name}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-2 mb-4 text-sm">
              <div>
                <span className="text-gray-400">Email:</span>
                <p className="text-white font-medium">{contact.email}</p>
              </div>
              <div>
                <span className="text-gray-400">Teléfono:</span>
                <p className="text-white font-medium">{contact.phone}</p>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-3 border-t border-slate-600">
              {/* Example actions, adjust href and onClick as needed */}
              <Link
                href={`/admin/contacts/edit/${contact.id}`} // Adjust path as per your routing
                className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors"
                title="Editar contacto"
              >
                <Edit size={18} />
                <span className="text-sm">Editar</span>
              </Link>
              <button
                className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors"
                // onClick={() => onDeleteContact(contact.id)} // Implement onDeleteContact
                title="Eliminar contacto"
              >
                <Trash2 size={18} />
                <span className="text-sm">Eliminar</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {contacts.length === 0 && (
        <p className="text-center text-gray-300 mt-4">
          No hay contactos para mostrar.
        </p>
      )}
    </div>
  );
};

export default ContactTable;
