"use client";

import React, { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useRouter, useSearchParams } from "next/navigation";
import { resetPasswordSchema, ResetPasswordType } from "@/lib/zod";
import Button from "../button/Button";
import { resetPasswordAction } from "@/actions/reset-password-action";

import { Eye, EyeOff } from "lucide-react";

export const ResetPasswordForm = () => {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("resetToken");

  const form = useForm<ResetPasswordType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: undefined,
      confirmPassword: undefined,
    },
  });

  async function onSubmit(values: ResetPasswordType) {
    setError(null);
    setMessage(null);

    if (!resetToken) {
      throw new Error("No se puede restablecer la contraseña token invalido");
    }

    const { password } = values;

    startTransition(async () => {
      const data = await resetPasswordAction(resetToken, password);

      if (data?.error) {
        setError(data.error || "An unexpected error occurred.");
        form.reset();
      }

      if (data?.success) {
        setMessage("Se ha restablecido la contraseña");
        form.reset();

        setTimeout(() => {
          router.replace("/login");
        }, 2000);
      }
    });
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Resetea la Contraseña
      </h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <div>
          <label className="block text-sm font-medium">Contraseña</label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              placeholder="********"
              {...form.register("password")}
              className="mt-1 mb-5 text-slate-600 selection:mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute top-2 right-3  text-gray-800 hover:text-gray-500 focus:outline-none"
            >
              {show ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {form.formState.errors.password && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium ">Confirmar</label>
          <div className="relative">
            <input
              type={show1 ? "text" : "password"}
              placeholder="********"
              {...form.register("confirmPassword")}
              className="mt-1 text-slate-600 mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            <button
              type="button"
              onClick={() => setShow1(!show1)}
              className="absolute top-2 right-3  text-gray-800 hover:text-gray-500 focus:outline-none"
            >
              {show1 ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {form.formState.errors.confirmPassword && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.confirmPassword.message}
            </p>
          )}
        </div>

        {error && (
          <p className="mt-5 text-center p-2 rounded border border-red-600 text-red-600">
            {error}
          </p>
        )}

        {message && (
          <p className="mt-5 text-center p-2 rounded border border-green-600 text-green-600">
            {message}
          </p>
        )}

        <Button
          type="submit"
          title={isPending ? "Cargando..." : "Restablecer"}
          variant="primary"
          size="full"
          disabled={isPending}
        />
      </form>
    </div>
  );
};
