"use client";

import React, { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerSchema, RegisterType } from "@/lib/zod";
import { registerAction } from "@/actions/register-action";
import Button from "../button/Button";
import { Eye, EyeOff } from "lucide-react";

export const RegisterForm = () => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);

  const form = useForm<RegisterType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
    },
  });

  async function onSubmit(values: RegisterType) {
    setIsPending(true);
    setError(null);

    if (values) {
      delete values.confirmPassword;
    }

    const response = await registerAction({
      ...values,
    });

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Se ha registrado exitosamente \n verifique su email");
      setIsPending(false);
      setTimeout(() => {
        router.replace("/login");
      }, 3000);
    }
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Registrar</h1>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="">
        <div>
          <label className="mt-3 block text-sm font-medium">Nombre</label>
          <input
            type="text"
            placeholder="Juan Perez"
            {...form.register("firstName")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.firstName && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.firstName?.message}
            </p>
          )}
        </div>
        <div>
          <label className="mt-3 block text-sm font-medium">Apellido</label>
          <input
            type="text"
            placeholder="Juan Perez"
            {...form.register("lastName")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.lastName && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.lastName?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Email</label>
          <input
            type="email"
            spellCheck={false}
            placeholder="user@gmail.com"
            {...form.register("email")}
            className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {form.formState.errors.email && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.email?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">Contraseña</label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              placeholder="********"
              {...form.register("password")}
              className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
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
              {form.formState.errors.password?.message}
            </p>
          )}
        </div>

        <div>
          <label className="mt-3 block text-sm font-medium">
            Confirma la contraseña
          </label>
          <div className="relative">
            <input
              type={show1 ? "text" : "password"}
              placeholder="********"
              {...form.register("confirmPassword")}
              className="mt-1 text-slate-600 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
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
              {form.formState.errors.confirmPassword?.message}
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
          title={isPending ? "Registrando..." : "Registrar"}
          variant="primary"
          size="full"
          disabled={isPending}
        />
      </form>
      <div className="text-center text-sm mt-3 text-slate-500">
        <Link className="hover:text-slate-200" href={"/login"}>
          Ya tienes cuenta?
        </Link>
      </div>
    </div>
  );
};
