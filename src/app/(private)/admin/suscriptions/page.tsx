"use client";

import {
  getSuscriptionExpiringIn,
  sendNotificationsActions,
  verifyExpirationActions,
} from "@/actions/suscription-actions";
import Button from "@/components/button/Button";
import { formatDate } from "@/lib/utils";
import React, { ChangeEvent, useEffect, useState } from "react";

type Suscription = {
  id: string;
  startDate: string;
  endDate: string;
  status: string;
  advice1: boolean;
  advice2: boolean;
  advice3: boolean;
  plan: {
    type: string;
    renewalByCompany: boolean;
    company?: { name: string; email: string | null };
  };
  qrcode: {
    code: string;
    group: string;
    isVirtual?: boolean;
    company?: { name: string; email: string | null };
    profile?: { firstName: string; lastName: string; user?: { email: string } };
  };
};

export default function SuscriptionsPage() {
  const [filter, setFilter] = useState<"0" | "1" | "15" | "30">("0");
  const [subs, setSubs] = useState<Suscription[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const getSuscriptions = async () => {
      setLoading(true);
      const res = await getSuscriptionExpiringIn(Number(filter));
      if (res.ok) {
        setSubs(Array.isArray(res.data) ? res.data : []);
      } else {
        setSubs([]);
      }
      setLoading(false);
    };
    getSuscriptions();
  }, [filter]);

  // Etiqueta de compañía/usuario
  const label = (s: Suscription) => {
    if (s.qrcode.company) return s.qrcode.company.name;
    const profileName = `${s.qrcode.profile?.firstName ?? ""} ${
      s.qrcode.profile?.lastName ?? ""
    }`.trim();
    return profileName || s.qrcode.code || "—";
  };

  const verifyExpiration = async () => {
    setLoading(true);
    const result = await verifyExpirationActions();
    if (result.error) {
      setLoading(false);
      setError(result.error);
      setMessage(null);
      setTimeout(() => {
        setError(null);
        window.location.reload();
      }, 3000);
    } else {
      setLoading(false);
      setMessage("Vencimientos verificados exitosamente");
      setError(null);
      setTimeout(() => {
        setMessage(null);
        window.location.reload();
      }, 3000);
    }
  };

  const sendNotification = async () => {
    if (subs.length === 0) return;
    setLoading(true);
    const result = await sendNotificationsActions(Number(filter), subs);
    if (result.error) {
      setLoading(false);
      setError(result.error);
      setMessage(null);
      setTimeout(() => {
        setError(null);
        window.location.reload();
      }, 2000);
    } else {
      setLoading(false);
      setMessage("Notificaciones enviadas exitosamente");
      setError(null);
      setTimeout(() => {
        setMessage(null);
        window.location.reload();
      }, 2000);
    }
    // const data = subs.map((s) => {
    //   return {
    //     companyName: s.plan.company?.name,
    //     companyEmail: s.plan.company?.email,
    //     email: s.qrcode.profile?.user?.email,
    //     firstName: s.qrcode.profile?.firstName,
    //     lastName: s.qrcode.profile?.lastName,
    //     qrcode: s.qrcode.code,
    //     qrGroup: s.qrcode.group,
    //     xdays: filter,
    //     plan: s.plan.type,
    //     renewalByCompany: s.plan.renewalByCompany,
    //     startDate: s.startDate,
    //     endDate: s.endDate,
    //     advice1: s.advice1,
    //     advice2: s.advice2,
    //     advice3: s.advice3,
    //   };
    // });
    // console.log(data);
  };

  return (
    <div className="p-6 mx-auto max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Suscripciones a vencer</h1>
        </div>

        <div className="ml-auto">
          <Button
            onClick={verifyExpiration}
            variant="primary"
            className="mr-10"
            title="Verificar vencimientos"
          />
          <Button
            onClick={sendNotification}
            variant="primary"
            className="mr-10"
            title="Enviar mails de notificación"
          />

          <select
            value={filter}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setFilter(e.target.value as "0" | "1" | "15" | "30")
            }
            className=" p-2 border  bg-black text-white rounded-md"
          >
            <option value="0">0 días</option>
            <option value="1">1 día</option>
            <option value="15">15 días</option>
            <option value="30">30 días</option>
          </select>
        </div>
      </div>

      {/* Estado cargando */}
      {loading && (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
          <p className="text-lg text-slate-500">Trabajando...</p>
        </div>
      )}

      {/* Estado sin resultados */}
      {!loading && subs.length === 0 && (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-center gap-6">
          <p className="text-2xl text-slate-400">
            No hay suscripciones sin notificar que venzan en {filter} día(s).
          </p>
        </div>
      )}

      {error && (
        <p className="my-5 text-center p-2 rounded border border-red-600 text-red-600">
          {error}
        </p>
      )}

      {message && (
        <p className="my-5 text-center p-2 rounded border border-green-600 text-green-600">
          {message}
        </p>
      )}

      {/* Estado con resultados */}
      {!loading && subs.length > 0 && (
        <div className="flex flex-col  justify-start w-full h-full sm:min-width-[400px]">
          <table className="w-full bg-slate-800 shadow-md rounded-lg md:min-w-[400px]  mx-auto">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                  Compañía / Usuario
                </th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                  Vencimiento
                </th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-100 uppercase tracking-wider">
                  Avisos
                </th>
              </tr>
            </thead>
            <tbody>
              {subs.map((s, index) => (
                <tr
                  key={s.id}
                  className={`${
                    index % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
                  } py-2 hover:bg-slate-600 transition-colors duration-200 text-gray-200`}
                >
                  <td className="p-2">
                    <div className="font-medium">{label(s)}</div>
                    {!s.qrcode.company && (
                      <div className="text-gray-400 text-xs">
                        {s.qrcode.code}
                      </div>
                    )}
                  </td>
                  <td className="p-2">
                    <div>{s.plan.type}</div>
                    <div className="text-xs text-gray-400">
                      {s.plan.renewalByCompany
                        ? "Renueva la compañía"
                        : "Renueva el usuario"}
                    </div>
                  </td>
                  <td className="p-2">
                    {formatDate(s.endDate)}
                    {/* {new Date(s.endDate.replace(" ", "T")).toLocaleDateString()} */}
                  </td>
                  <td className="p-2">
                    <span
                      className={
                        s.status === "ACTIVE"
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="p-2 space-x-1">
                    <span
                      className={
                        "px-2 py-1 rounded text-white " +
                        (s.advice1 ? "bg-green-600" : "bg-gray-400")
                      }
                    >
                      30
                    </span>
                    <span
                      className={
                        "px-2 py-1 rounded text-white " +
                        (s.advice2 ? "bg-green-600" : "bg-gray-400")
                      }
                    >
                      15
                    </span>
                    <span
                      className={
                        "px-2 py-1 rounded text-white " +
                        (s.advice3 ? "bg-green-600" : "bg-gray-400")
                      }
                    >
                      1
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
