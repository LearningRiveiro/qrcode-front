"use client";

import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { Country, updateCompanySchema, UpdateCompanyType } from "../../lib/zod";
import Image from "next/image";
import { updateCompany } from "../../actions/companies-action";
import { MdAddBox, MdDeleteForever } from "react-icons/md";

export const EditCompanyForm = ({
  company,
  countries,
}: {
  company: UpdateCompanyType;
  countries: Country[];
}) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    company.logoUrl || null
  );

  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    formState: { errors },
  } = useForm<UpdateCompanyType>({
    resolver: zodResolver(updateCompanySchema),
    defaultValues: {
      id: company.id,
      name: company.name,
      address: {
        streetName: company.address?.streetName,
        streetNumber: company.address?.streetNumber,
        floor: company.address?.floor,
        apartment: company.address?.apartment,
        cityName: company.address?.cityName,
        postalCode: company.address?.postalCode,
        countryId: company.address?.countryId,
      },
      areaCode: company.areaCode,
      phone: company.phone,
      email: company.email,
      cuit: company.cuit,
      contacts: company.contacts || [],
      logoUrl: company.logoUrl,
      file: null,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  const selectedCountryId = watch("address.countryId");

  useEffect(() => {
    const selectedCountry = countries.find(
      (country) => country.id === selectedCountryId
    );

    if (selectedCountry) {
      setValue("areaCode", selectedCountry.phoneCode);
    } else {
      setValue("areaCode", ""); // limpia si no hay país seleccionado
    }
  }, [selectedCountryId, countries, setValue]);

  const onSubmit = async (values: UpdateCompanyType) => {
    // 1. Resetear estados y mostrar loading
    setIsPending(true);
    setError(null);
    setMessage(null);

    try {
      // 2. Preparar FormData
      const formData = createFormData(values);

      // console.log("formData contents:");
      // for (const pair of formData.entries()) {
      //   console.log(pair[0] + ": " + pair[1]);
      // }

      // 3. Enviar datos
      const response = await updateCompany(formData, company.id);

      // 4. Manejar errores de la API
      if (response && !response.success) {
        throw new Error("Error al actualizar la institución");
      }

      // 5. Éxito - mostrar mensaje y redirigir
      handleSuccess();
    } catch (err) {
      // 6. Manejar errores
      handleError(err);
    } finally {
      // 7. Restaurar estado de carga
      setIsPending(false);
    }
  };

  // Funciones auxiliares:
  const createFormData = (values: UpdateCompanyType): FormData => {
    const formData = new FormData();

    formData.append("name", values.name || "");
    formData.append("address[streetName]", values.address?.streetName || "");
    formData.append(
      "address[streetNumber]",
      values.address?.streetNumber || ""
    );
    formData.append("address[floor]", values.address?.floor || "");
    formData.append("address[apartment]", values.address?.apartment || "");
    formData.append("address[cityName]", values.address?.cityName || "");
    formData.append("address[postalCode]", values.address?.postalCode || "");
    formData.append("address[countryId]", values.address?.countryId || "");
    formData.append("phone", values.phone || "");
    formData.append("email", values.email || "");

    formData.append("cuit", values.cuit || "");
    formData.append("areaCode", values.areaCode || "");

    if (values.contacts && Array.isArray(values.contacts)) {
      values.contacts.forEach((contact, index) => {
        formData.append(`contacts[${index}][name]`, contact.name);
        formData.append(`contacts[${index}][email]`, contact.email);
        formData.append(`contacts[${index}][phone]`, contact.phone || "");
      });
    }

    if (values.file) {
      formData.append("file", values.file as File);
    }

    return formData;
  };

  const handleSuccess = () => {
    setMessage("Institución actualizada exitosamente");
    setTimeout(() => {
      router.push("/admin/companies");
      router.refresh();
    }, 2000);
  };

  const handleError = (error: unknown) => {
    const errorMessage =
      error instanceof Error ? error.message : "Ocurrió un error desconocido";
    setError(errorMessage);
  };
  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">
        Actualizar Institución
      </h1>
      {/* <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...register("name")}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-600">
                {errors.name?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Dirección</label>
            <input
              type="text"
              placeholder="Av.Libertador 100"
              {...register("address")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.address && (
              <p className="mt-2 text-sm text-red-600">
                {errors.address?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Teléfono</label>
            <input
              type="text"
              placeholder="11-x-666-6666"
              {...register("phone")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.phone && (
              <p className="mt-2 text-sm text-red-600">
                {errors.phone?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Email</label>
            <input
              type="text"
              placeholder="11-x-666-6666"
              {...register("email")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">
                {errors.email?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Cuit</label>
            <input
              type="text"
              placeholder="11-x-666-6666"
              {...register("cuit")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.cuit && (
              <p className="mt-2 text-sm text-red-600">
                {errors.cuit?.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex justify-between items-end">
              <label className="mt-3 block text-sm font-medium h-7">
                Contactos
              </label>
              <button
                type="button"
                onClick={() => append({ name: "", email: "", phone: "" })}
              >
                <MdAddBox size={30} color="#1D4ED8" />
              </button>
            </div>
            {fields.map((field, i) => (
              <div key={field.id} className="flex gap-2 mt-2">
                <input
                  {...register(`contacts.${i}.name`)}
                  placeholder="Nombre"
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.email`)}
                  placeholder="Email"
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.phone`)}
                  placeholder="Teléfono"
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <button type="button" onClick={() => remove(i)}>
                  <MdDeleteForever size={30} color="red" />
                </button>
              </div>
            ))}
            {errors.contacts && (
              <p className="mt-2 text-sm text-red-600">
                {errors.contacts?.message}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Logo Institución (opcional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("file", file);
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl);
                }
              }}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {previewUrl && (
              <Image
                width={150}
                height={50}
                src={previewUrl}
                alt="Vista previa de la imagen"
                className="mt-3 w-[150px] h-[50px] object-fit bg-white "
              />
            )}
            {errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {errors.file.message as string}
              </p>
            )}
          </div>

          {error && (
            <p className="w mt-5 text-center p-2 rounded border border-red-600 text-red-600">
              {error}
            </p>
          )}
          {message && (
            <p className="mt-5 text-center p-2 rounded border border-green-600 text-green-600">
              {message}
            </p>
          )}
        </div>

        <div className="flex justify-around items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="md"
            onClick={() => router.push(`/admin/companies`)}
            disabled={isPending}
          />
          <Button
            type="submit"
            title={isPending ? "Actualizando..." : "Actualizar"}
            variant="primary"
            size="md"
            disabled={isPending}
          />
        </div>
      </form> */}
      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...register("name")}
              className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-600">
                {errors.name?.message}
              </p>
            )}
          </div>

          {/* <div>
                  <label className="mt-3 block text-sm font-medium">Dirección</label>
                  <input
                    type="text"
                    placeholder="Av.Libertador 100"
                    {...register("address")}
                    className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                  {errors.address && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.address?.message}
                    </p>
                  )}
                </div> */}

          <fieldset className="mt-5 border p-3 rounded border-slate-600">
            <legend className="text-sm font-medium">Dirección</legend>

            <div className="grid md:grid-cols-2 gap-4 mt-2">
              <div>
                <label className="block text-sm">Calle</label>
                <input
                  type="text"
                  {...register("address.streetName")}
                  className="mt-1 block w-full p-2 border bg-slate-700 text-white rounded"
                />
                {errors.address?.streetName && (
                  <p className="text-sm text-red-600">
                    {errors.address.streetName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm">Número</label>
                <input
                  type="text"
                  {...register("address.streetNumber")}
                  className="mt-1 block w-full p-2 border bg-slate-700 text-white rounded"
                />
                {errors.address?.streetNumber && (
                  <p className="text-sm text-red-600">
                    {errors.address.streetNumber.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm">Piso</label>
                <input
                  type="text"
                  {...register("address.floor")}
                  className="mt-1 block w-full p-2 border bg-slate-700 text-white rounded"
                />
              </div>

              <div>
                <label className="block text-sm">Departamento</label>
                <input
                  type="text"
                  {...register("address.apartment")}
                  className="mt-1 block w-full p-2 border bg-slate-700 text-white rounded"
                />
              </div>

              <div>
                <label className="block text-sm">Ciudad</label>
                <input
                  type="text"
                  {...register("address.cityName")}
                  className="mt-1 block w-full p-2 border bg-slate-700 text-white rounded"
                />
                {errors.address?.cityName && (
                  <p className="text-sm text-red-600">
                    {errors.address.cityName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm">Código Postal</label>
                <input
                  type="text"
                  {...register("address.postalCode")}
                  className="mt-1 block w-full p-2 border bg-slate-700 text-white rounded"
                />
                {errors.address?.postalCode && (
                  <p className="text-sm text-red-600">
                    {errors.address.postalCode.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mt-3 block text-sm font-medium">País</label>

                <select
                  {...register("address.countryId")}
                  className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option value="">Seleccione País</option>
                  {countries &&
                    countries.map((country: Country) => (
                      <option key={country.id} value={country.id}>
                        {country.name}
                      </option>
                    ))}
                </select>
                {errors.address?.countryId && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.address?.countryId.message}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            <div>
              <label
                htmlFor="areaCode"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Código de Área
              </label>
              <input
                id="areaCode"
                type="text"
                {...register("areaCode")}
                placeholder="Código de área (opcional)"
                className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                disabled={true}
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Teléfono <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                type="text"
                {...register("phone")}
                placeholder="Número de teléfono"
                className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Email</label>
            <input
              type="text"
              placeholder="ejemplo@ejemplo.com"
              {...register("email")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">
                {errors.email?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Cuit</label>
            <input
              type="text"
              placeholder="27123456789"
              {...register("cuit")}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.cuit && (
              <p className="mt-2 text-sm text-red-600">
                {errors.cuit?.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex justify-between items-end">
              <label className="mt-3 block text-sm font-medium h-7">
                Contactos
              </label>
              <button
                type="button"
                onClick={() => append({ name: "", email: "", phone: "" })}
              >
                <MdAddBox size={30} color="#1D4ED8" />
              </button>
            </div>
            {fields.map((field, i) => (
              <div key={field.id} className="flex gap-2 mt-2">
                <input
                  {...register(`contacts.${i}.name`)}
                  placeholder="Nombre"
                  className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.email`)}
                  placeholder="Email"
                  className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <input
                  {...register(`contacts.${i}.phone`)}
                  placeholder="Teléfono"
                  className="mt-1  block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                />
                <button type="button" onClick={() => remove(i)}>
                  <MdDeleteForever size={30} color="red" />
                </button>
              </div>
            ))}

            {errors.contacts && (
              <p className="mt-2 text-sm text-red-600">
                {errors.contacts?.message}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Logo Institución (opcional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("file", file); // Guarda el file en el formulario
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl); // Muestra la preview
                }
              }}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {previewUrl && (
              <Image
                width={150}
                height={50}
                src={previewUrl}
                alt="Vista previa de la imagen"
                className="mt-3 w-[150px] h-[50px] object-fit  mx-left bg-white"
              />
            )}
            {errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {errors.file.message as string}
              </p>
            )}
          </div>

          {error && (
            <p className="w mt-5 text-center p-2 rounded border border-red-600 text-red-600">
              {error}
            </p>
          )}
          {message && (
            <p className="mt-5 text-center p-2 rounded border border-green-600 text-green-600">
              {message}
            </p>
          )}
        </div>

        <div className="flex justify-evenly items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="full"
            onClick={() => router.push(`/admin/companies`)}
          />
          <Button
            type="submit"
            title={isPending ? "Actualizando..." : "Actualizar"}
            variant="primary"
            size="full"
            disabled={isPending}
          />
        </div>
      </form>
    </div>
  );
};
