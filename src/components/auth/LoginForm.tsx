"use client";

import React, { useState, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Link from "next/link";

import Button from "../button/Button";
import { loginAction } from "@/actions/login-action";
import { loginSchema, LoginType } from "@/lib/zod";
import { useRouter } from "next/navigation";

import { useUserStore } from "@/store/user/user-store";

export const LoginForm = ({ returnUrl }: { returnUrl: string }) => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);

  const form = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginType) {
    setError(null);

    startTransition(async () => {
      const result = await loginAction(values);

      if (result?.error) {
        setError(result.error || "An unexpected error occurred.");
        form.reset();
        return;
      }
      if (result?.success && result.data?.user) {
        const user = {
          id: result.data.user.id,
          role: result.data.user.role,
          email: result.data.user.email,
          firstName: result.data.user.firstName,
          lastName: result.data.user.lastName,
        };

        setUser(user); // ✅ Guardamos el usuario en Zustand

        router.refresh();
        router.push(returnUrl);
      }
      form.reset();
    });
  }

  // Estilos de formulario modernizados: Usan card-bg y foreground
  const inputClass = "my-2 block w-full p-3 rounded-lg shadow-sm border border-gray-300 dark:border-gray-700 bg-card-bg text-foreground placeholder-gray-500 focus:ring-primary-blue focus:border-primary-blue sm:text-sm";
  const containerClass = "w-full border border-gray-300 dark:border-gray-700 shadow-2xl rounded-xl p-6 sm:max-w-md mx-auto bg-card-bg text-foreground";


  return (
    <div className={containerClass}>
      <h1 className="text-2xl font-bold text-center mb-5 text-primary-blue dark:text-sky-400">Iniciar Sesión</h1>

      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div>
          <label className="block text-sm font-medium text-foreground">Email</label>
          <input
            type="email"
            placeholder="user@gmail.com"
            spellCheck={false}
            {...form.register("email")}
            className={inputClass}
          />
          {form.formState.errors.email && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground">Contraseña</label>
          <input
            type="password"
            placeholder="********"
            {...form.register("password")}
            className={inputClass}
          />
          {form.formState.errors.password && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.password.message}
            </p>
          )}
        </div>

        <div>
          {error && (
            <p className="text-center p-2 rounded border border-red-600 text-red-600">
              {error}
            </p>
          )}
        </div>

        <Button
          type="submit"
          title="Login"
          variant="primary"
          size="full"
          disabled={isPending}
          className="mt-5"
        />
      </form>

      <div className="w-full flex flex-col justify-center items-center gap-3 text-sm mt-5 text-gray-500 dark:text-gray-400 sm:flex-row">
        <Link className="hover:text-primary-blue transition-colors" href={"/register"}>
          No estás registrado?
        </Link>
        <Link className="hover:text-primary-blue transition-colors" href={"/forgoten-password"}>
          Olvidaste la contraseña?
        </Link>
      </div>
    </div>
  );
};
