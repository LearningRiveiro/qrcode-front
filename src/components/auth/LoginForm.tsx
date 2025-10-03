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

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Login</h1>

      {/* 👇 noValidate desactiva validación nativa del navegador */}
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="user@gmail.com"
            spellCheck={false}
            {...form.register("email")}
            className="my-2 block w-full p-2 rounded-md shadow-sm 
                       border border-gray-500 
                       bg-slate-900 text-slate-100 placeholder-slate-400
                       focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.email && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium ">Contraseña</label>
          <input
            type="password"
            placeholder="********"
            {...form.register("password")}
            className="my-2 block w-full p-2 rounded-md shadow-sm 
                       border border-gray-500 
                       bg-slate-900 text-slate-100 placeholder-slate-400
                       focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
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
        />
      </form>

      <div className="w-full flex flex-col justify-center items-center gap-5 text-sm mt-3 text-slate-500 sm:flex-row">
        <Link className="hover:text-slate-200" href={"/register"}>
          No estás registrado?
        </Link>
        <Link className="hover:text-slate-200" href={"/forgoten-password"}>
          Olvidaste la contraseña?
        </Link>
      </div>
    </div>
  );
};
