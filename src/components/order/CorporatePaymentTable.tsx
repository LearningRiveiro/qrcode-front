"use client";

import { formatIsoToDDMMYYYY } from "@/lib/utils";
import { CorporatePayment } from "./AdminOrderList";

interface CorporatePaymentTableProps {
  payments: CorporatePayment[];
}

const CorporatePaymentTable = ({ payments }: CorporatePaymentTableProps) => {
  // You might want to add search/pagination for contacts if the list is long
  // For now, we'll just display them.

  const total = payments.reduce(
    (acc, payment) => acc + payment.transactionAmount,
    0
  );

  return (
    <div className="w-full">
      {/* Tabla para desktop */}
      <div className="hidden md:block w-full overflow-x-auto">
        <table className="w-full bg-slate-700 shadow-md rounded-lg text-gray-200">
          <thead className="text-xs text-gray-100 uppercase bg-gray-600">
            <tr>
              <th className="px-4 py-3 text-left font-bold">Fecha</th>
              <th className="px-2 py-3 text-left font-bold">Método</th>
              <th className="px-2 py-3 text-left font-bold">Monto</th>
              <th className="px-2 py-3 text-left font-bold">Notas</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, idx) => (
              <tr
                key={payment.id}
                className={`${
                  idx % 2 === 0 ? "bg-slate-700" : "bg-slate-600"
                } hover:bg-slate-500 transition-colors duration-200`}
              >
                <td className="p-2">
                  {formatIsoToDDMMYYYY(payment.createdAt)}
                </td>
                <td className="p-2">{payment.paymentMethod}</td>
                <td className="p-2">${payment.transactionAmount}</td>
                <td className="p-2">{payment.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end mt-4 border-t border-slate-700">
          <p className="text-md text-white p-3">
            Total: <span className="text-xl font-bold ml-10">${total}</span>
          </p>
        </div>
      </div>

      {/* Tarjetas para mobile */}
      <div className="block md:hidden w-full space-y-3">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="bg-slate-700 rounded-lg p-4 shadow-md border border-slate-600 text-gray-200"
          >
            <div className="mb-3">
              <p className="text-white font-medium">
                <span className="text-gray-400">Fecha: </span>
                {formatIsoToDDMMYYYY(payment.createdAt)}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 mb-4 text-sm">
              <div>
                <p className="text-white font-medium">
                  <span className="text-gray-400">Método: </span>

                  {payment.paymentMethod}
                </p>
              </div>
              <div>
                <p className="text-white font-medium">
                  <span className="text-gray-400">Monto: </span>$
                  {payment.transactionAmount}
                </p>
              </div>
              <div>
                <p className="text-white font-medium">
                  <span className="text-gray-400">Notas: </span>
                </p>
                <p> {payment.notes}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {payments.length === 0 && (
        <p className="text-center text-gray-300 mt-4">
          No hay Pagos parciales para mostrar.
        </p>
      )}
    </div>
  );
};

export default CorporatePaymentTable;
