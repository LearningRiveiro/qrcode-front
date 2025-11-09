"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema, AddressFormValues } from "@/lib/zod";
import { Country } from "@/lib/interfaces";
import Button from "../button/Button";
import { useAddressStore } from "@/store/address/address-store";
import { useCartStore } from "@/store/cart-store";
import { useRouter } from "next/navigation";
import { capitalizeFirstLetterOfEachWord } from "@/lib/utils";

interface Props {
  countries: Country[];
}

export const BillingAddressForm = ({ countries }: Props) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const address = useAddressStore((state) => state.address);
  const setAddress = useAddressStore((state) => state.setAddress);
  const cart = useCartStore((state) => state.cart);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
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

  const onSubmit = async (data: AddressFormValues) => {
    const hasPhysicalProducts = cart.some(
      (product) => product.type === "PHYSICAL"
    );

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
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      setSubmitSuccess(false);
      setSubmitMessage("Ocurrió un error al guardar la dirección.");
    } finally {
      setIsSubmitting(false);
      if (hasPhysicalProducts) {
        router.push("/checkout/shipping-address");
      } else {
        router.push("/checkout/confirm-order");
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl overflow-hidden my-10 
      bg-gradient-to-b from-gray-900 to-gray-800 
      dark:from-gray-950 dark:to-gray-900 border border-blue-700/50">
      
      {/* Header */}
      <div className="px-6 py-4 bg-blue-600 dark:bg-blue-700 border-b border-blue-800">
        <h2 className="text-xl text-center font-semibold text-white">
          Información del Comprador
        </h2>
      </div>

      {/* Mensaje de éxito/error */}
      {submitSuccess !== null && submitMessage && (
        <div
          className={`px-6 py-3 ${
            submitSuccess
              ? "bg-green-700 text-green-100"
              : "bg-red-700 text-red-100"
          }`}
        >
          {submitMessage}
        </div>
      )}

      {/* Formulario */}
      <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-6">
        <div className="space-y-6">
          {/* Nombre y Apellido */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              id="firstName"
              label="Nombre"
              required
              register={register("firstName")}
              error={errors.firstName?.message}
            />
            <InputField
              id="lastName"
              label="Apellido"
              required
              register={register("lastName")}
              error={errors.lastName?.message}
            />
          </div>

          {/* Calle */}
          <InputField
            id="streetName"
            label="Calle"
            required
            register={register("streetName")}
            error={errors.streetName?.message}
          />

          {/* Número / Piso / Depto */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField
              id="streetNumber"
              label="Número"
              required
              register={register("streetNumber")}
              error={errors.streetNumber?.message}
            />
            <InputField id="floor" label="Piso" register={register("floor")} />
            <InputField
              id="apartment"
              label="Departamento"
              register={register("apartment")}
            />
          </div>

          {/* Código postal / Ciudad */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              id="postalCode"
              label="Código Postal"
              required
              register={register("postalCode")}
              error={errors.postalCode?.message}
            />
            <InputField
              id="cityName"
              label="Ciudad"
              required
              register={register("cityName")}
              error={errors.cityName?.message}
            />
          </div>

          {/* País */}
          <div>
            <label
              htmlFor="countryId"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              País <span className="text-red-500">*</span>
            </label>
            <select
              id="countryId"
              {...register("countryId")}
              className="w-full px-3 py-2 bg-gray-800 border border-blue-700 rounded-md 
                focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-100"
            >
              <option value="">Selecciona un país</option>
              {countries.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.name}
                </option>
              ))}
            </select>
            {errors.countryId && (
              <p className="mt-1 text-xs text-red-400">
                {errors.countryId.message}
              </p>
            )}
          </div>

          {/* Teléfono */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              id="areaCode"
              label="Código de Área"
              register={register("areaCode")}
              disabled
            />
            <InputField
              id="phone"
              label="Teléfono"
              required
              register={register("phone")}
              error={errors.phone?.message}
            />
          </div>
        </div>

        {/* Botones */}
        <div className="mt-8 pt-5 border-t border-blue-800 flex justify-end space-x-3">
          <Button
            title="Cancelar"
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

/** Subcomponente para inputs reutilizables */
const InputField = ({
  id,
  label,
  required,
  register,
  error,
  disabled = false,
}: {
  id: string;
  label: string;
  required?: boolean;
  register: any;
  error?: string;
  disabled?: boolean;
}) => (
  <div>
    <label
      htmlFor={id}
      className="block text-sm font-medium text-gray-300 mb-1"
    >
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      id={id}
      type="text"
      disabled={disabled}
      {...register}
      placeholder={label}
      className={`w-full px-3 py-2 bg-gray-800 border border-blue-700 rounded-md 
        focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-100 
        placeholder-gray-500 disabled:opacity-70 disabled:cursor-not-allowed`}
    />
    {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
  </div>
);
