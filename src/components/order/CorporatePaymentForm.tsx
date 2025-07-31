"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CorporatePayment, corporatePaymentSchema } from "@/lib/zod";
import Button from "../button/Button";
import { useState } from "react";
import { createCorporatePayment } from "@/actions/auth/corporate-payment-actions";
import { useRouter } from "next/navigation";

export default function CorporatePaymentForm({
  orderId,
  balance,
  setOpenPaymentId,
  refreshOrders,
}: {
  orderId: string;
  balance: number;
  setOpenPaymentId: (id: string | null) => void;
  refreshOrders: () => Promise<void>;
}) {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CorporatePayment>({
    resolver: zodResolver(corporatePaymentSchema),
    mode: "onTouched",
  });

  const onSubmit = async (values: CorporatePayment) => {
    setError(null);
    setMessage(null);
    setIsLoading(true);
    if (balance < values.transactionAmount) {
      setError("el importe no puede ser mayor al saldo");
      setIsLoading(false);
      return;
    }

    const result = await createCorporatePayment(
      orderId,
      values.transactionAmount,
      values.paymentMethod,
      values.notes || ""
    );

    if (result.error) {
      setError(result.error);
      setIsLoading(false);
      return;
    }

    setMessage("Pago creado exitosamente");
    setIsLoading(false);
    setTimeout(async () => {
      setMessage(null);
      setIsLoading(false);
      reset();
      setOpenPaymentId(null);
      await refreshOrders();
      router.replace("/admin/orders");
    }, 2000);

    // Aquí podrías hacer un fetch/axios para enviar al backend
  };

  return (
    <div className=" w-full  border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <div>
          <label className="block font-medium">Método de Pago</label>
          <input
            {...register("paymentMethod")}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Ej: Transferencia, Efectivo"
          />
          {errors.paymentMethod && (
            <p className="text-red-500 text-sm">
              {errors.paymentMethod.message}
            </p>
          )}
        </div>

        <div>
          <label className="block font-medium">Monto</label>
          <input
            type="number"
            step="0.01"
            {...register("transactionAmount", { valueAsNumber: true })}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Ej: 1200.50"
          />
          {errors.transactionAmount && (
            <p className="text-red-500 text-sm">
              {errors.transactionAmount.message}
            </p>
          )}
        </div>

        <div>
          <label className="block font-medium">Notas</label>
          <textarea
            {...register("notes")}
            className="mt-1 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Notas opcionales"
          />
        </div>
        {error && (
          <p className="text-center p-2 mt-5 rounded border border-red-600 text-red-600">
            {error}
          </p>
        )}

        {message && (
          <p className="text-center p-2 rounded border border-green-600 text-green-600 my-5">
            {message}
          </p>
        )}

        <div className="flex justify-evenly items-center mt-5 gap-5">
          <Button
            type="submit"
            title={isLoading ? "Generando..." : "Generar"}
            variant="primary"
            size="full"
            disabled={isLoading}
          />
        </div>
      </form>
    </div>
  );
}
