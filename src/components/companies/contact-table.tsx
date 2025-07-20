"use client";

import type { CompanyContact } from "@/lib/zod";

interface ContactTableProps {
  contacts: CompanyContact[];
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
