"use client";
//
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
// Asegúrate de importar el esquema correcto
// Importa la acción adecuada para crear el perfil
import Button from "../button/Button";
//import { updateProfile } from "@/actions/profile-action";
import { updateUserSchema, UpdateUserType } from "@/lib/zod";
import { updateUser } from "@/actions/users-actions";
import { Eye, EyeOff } from "lucide-react";
import { useUserStore } from "@/store/user/user-store";

export const EditUserForm = ({ user }: { user: UpdateUserType }) => {
  const router = useRouter();

  const refreshUser = useUserStore((state) => state.refreshUser);

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);

  const form = useForm<UpdateUserType>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: {
      firstName: user.firstName ?? "",
      lastName: user.lastName ?? "",
      email: user.email ?? "",
    },
  });

  const onSubmit = async (values: UpdateUserType) => {
    setIsPending(true);
    setError(null);
    if (!values.password) {
      delete values.password;
    }

    const response = await updateUser({
      id: user.id!,
      values: values,
    });
    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Perfil actualizado exitosamente");
      refreshUser();
      setIsPending(false);
      // Redirigir o realizar otra acción después de crear el perfil
      setTimeout(() => {
        router.replace(`/profile`); // Cambia la ruta según sea necesario
      }, 3000);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[375px]  md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Actualizar Usuario
      </h1>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div className="grid grid-cols-1  gap-5 lg:grid-cols-2 ">
          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...form.register("firstName")}
              className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
            />
            {form.formState.errors.firstName && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.firstName?.message}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">Apellido</label>
            <input
              type="text"
              placeholder="Pérez"
              {...form.register("lastName")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.lastName && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.lastName?.message}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">email</label>
            <input
              type="email"
              spellCheck={false}
              {...form.register("email")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.email && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.email?.message}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">password</label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="********"
                {...form.register("password")}
                className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute top-2 right-3  text-white hover:text-gray-500 focus:outline-none"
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

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">
              confirma password
            </label>
            <div className="relative">
              <input
                type={show1 ? "text" : "password"}
                placeholder="********"
                {...form.register("confirmPassword")}
                className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setShow1(!show1)}
                className="absolute top-2 right-3  text-white hover:text-gray-500 focus:outline-none"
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
        </div>

        <div>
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
        </div>

        <div className="flex justify-between items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="md"
            onClick={() => router.push(`/profile`)}
          />
          <Button
            type="submit"
            title={isPending ? "Actualizando..." : "Actualizar"}
            variant="primary"
            size="md"
            disabled={isPending}
          />
        </div>
      </form>
    </div>
  );
};
