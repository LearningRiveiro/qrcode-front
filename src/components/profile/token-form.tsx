"use client";

// import React, { useState, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Button from "../button/Button";
//
import { extendedDataSchema, ExtendedDataType } from "@/lib/zod";
import { getExtendedProfileByCode } from "@/actions/profile-action";
import { useState } from "react";

export const TokenForm = ({ code }: { code: string }) => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState<boolean>(false);

  const form = useForm<ExtendedDataType>({
    resolver: zodResolver(extendedDataSchema),
    defaultValues: {
      password: undefined,
    },
  });

  async function onSubmit(values: ExtendedDataType) {
    setError(null);
    setIsPending(true);

    const response = await getExtendedProfileByCode(code, values.password);
    if (response.error) {
      console.log(response.error);
      setError(response.error);
      setIsPending(false);
    }

    console.log(response.data);
    setIsPending(false);
  }

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Token</h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <div>
          <input
            type="password"
            placeholder="********"
            {...form.register("password")}
            className="mt-1 text-slate-600 mb-3 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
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
          title="Enviar"
          variant="primary"
          size="full"
          disabled={isPending}
        />
      </form>
    </div>
  );
};
