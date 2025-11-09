"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShippingAddressFormValues, shippingAddressSchema } from "@/lib/zod";
import { Country } from "@/lib/interfaces";
import Button from "../button/Button";
import { useShippingAddressStore } from "@/store/address/shipping-address-store";
import { useRouter } from "next/navigation";
import { capitalizeFirstLetterOfEachWord } from "@/lib/utils";

interface Props {
  countries: Country[];
}

export const ShippingAddressForm = ({ countries }: Props) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const address = useShippingAddressStore((state) => state.address);
  const setAddress = useShippingAddressStore((state) => state.setAddress);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<ShippingAddressFormValues>({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: {
      firstName: address.firstName || "",
      lastName: address.lastName || "",
      streetName: address.streetName || "",
      streetNumber: address.streetNumber || "",
      floor: address.floor || "",
      apartment: address.apartment || "",
      postalCode: address.postalCode || "",
      cityName: address.cityName || "",
      countryId: address.countryId || "",
      countryName: address.countryName || "",
      areaCode: address.areaCode || "",
      phone: address.phone || "",
    },
  });

  const selectedCountryId = watch("countryId");

  useEffect(() => {
    const selectedCountry = countries.find(
      (country) => country.id === selectedCountryId
    );

    if (selectedCountry) {
      setValue("areaCode", selectedCountry.phoneCode);
      setValue("countryName", selectedCountry.name);
    } else {
      setValue("areaCode", "");
    }
  }, [selectedCountryId, countries, setValue]);

  const onSubmit = async (data: ShippingAddressFormValues) => {
    setAddress({
      ...data,
      firstName: capitalizeFirstLetterOfEachWord(data.firstName),
      lastName: capitalizeFirstLetterOfEachWord(data.lastName),
      streetName: capitalizeFirstLetterOfEachWord(data.streetName),
      cityName: capitalizeFirstLetterOfEachWord(data.cityName),
      countryName: capitalizeFirstLetterOfEachWord(data.countryName),
      apartment: data.apartment
        ? capitalizeFirstLetterOfEachWord(data.apartment)
        : "",
    });

    setIsSubmitting(true);
    setSubmitSuccess(null);

    try {
      setSubmitSuccess(true);
      reset();
      router.push("/checkout/confirm-order");
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      setSubmitSuccess(false);
      setSubmitMessage("Ocurrió un error al guardar la dirección.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-8 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 shadow-lg">
      <div className="px-6 py-4 bg-gradient-to-r from-blue-700 to-blue-900 dark:from-blue-600 dark:to-blue-800 border-b border-gray-400 dark:border-gray-700">
        <h2 className="text-xl text-center font-semibold text-white">
          Información del comprador
        </h2>
      </div>

      {submitSuccess !== null && submitMessage !== null && (
        <div
          className={`px-6 py-3 ${
            submitSuccess
              ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
              : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
          }`}
        >
          {submitMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-6">
        <div className="space-y-6">
          {/* NOMBRE / APELLIDO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: "firstName", label: "Nombre" },
              { id: "lastName", label: "Apellido" },
            ].map(({ id, label }) => (
              <div key={id}>
                <label
                  htmlFor={id}
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {label} <span className="text-red-500">*</span>
                </label>
                <input
                  id={id}
                  type="text"
                  {...register(id as keyof ShippingAddressFormValues)}
                  placeholder={`Ingresa tu ${label.toLowerCase()}`}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
                />
                {errors[id as keyof ShippingAddressFormValues] && (
                  <p className="mt-1 text-xs text-red-500">
                    {
                      errors[id as keyof ShippingAddressFormValues]
                        ?.message as string
                    }
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* CALLE / NÚMERO / PISO / DEPTO */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { id: "streetName", label: "Calle", span: 2 },
              { id: "streetNumber", label: "Número" },
              { id: "floor", label: "Piso" },
              { id: "apartment", label: "Departamento" },
            ].map(({ id, label, span }) => (
              <div key={id} className={span ? `md:col-span-${span}` : ""}>
                <label
                  htmlFor={id}
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  {label}
                  {["streetName", "streetNumber"].includes(id) && (
                    <span className="text-red-500">*</span>
                  )}
                </label>
                <input
                  id={id}
                  type="text"
                  {...register(id as keyof ShippingAddressFormValues)}
                  placeholder={label}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
                />
              </div>
            ))}
          </div>

          {/* CIUDAD / CP / PAÍS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Ciudad <span className="text-red-500">*</span>
              </label>
              <input
                {...register("cityName")}
                placeholder="Ciudad"
                className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Código Postal <span className="text-red-500">*</span>
              </label>
              <input
                {...register("postalCode")}
                placeholder="CP"
                className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                País <span className="text-red-500">*</span>
              </label>
              <select
                {...register("countryId")}
                className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
              >
                <option value="">Selecciona un país</option>
                {countries.map((country) => (
                  <option key={country.id} value={country.id}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* TELÉFONO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Código de área
              </label>
              <input
                {...register("areaCode")}
                disabled
                className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Teléfono <span className="text-red-500">*</span>
              </label>
              <input
                {...register("phone")}
                placeholder="Número de teléfono"
                className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-gray-300 dark:border-gray-700 flex justify-end space-x-3">
          <Button
            title="Volver"
            type="button"
            disabled={isSubmitting}
            variant="secondary"
            onClick={() => router.back()}
          />
          <Button
            title={isSubmitting ? "Continuando..." : "Continuar"}
            type="submit"
            disabled={isSubmitting}
            variant="primary"
          />
        </div>
      </form>
    </div>
  );
};
