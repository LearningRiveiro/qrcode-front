"use client";

import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
// Asegúrate de importar el esquema correcto
// Importa la acción adecuada para crear el perfil
import Button from "../button/Button";
import { Country, createCompanySchema, CreateCompanyType } from "@/lib/zod";
import Image from "next/image";
import { createCompany } from "@/actions/companies-action";

import { MdAddBox, MdDeleteForever } from "react-icons/md";

export interface CreateCompanyFormProps {
  countries: Country[];
}

export const CreateCompanyForm: React.FC<CreateCompanyFormProps> = ({
  countries,
}) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    formState: { errors },
  } = useForm<CreateCompanyType>({
    resolver: zodResolver(createCompanySchema),
    defaultValues: {
      name: undefined,
      address: {
        streetName: undefined,
        streetNumber: undefined,
        floor: undefined,
        apartment: undefined,
        cityName: undefined,
        postalCode: undefined,
        countryId: undefined,
      },
      areaCode: "",
      phone: undefined,
      email: "",
      cuit: undefined,
      contacts: [{ name: "", email: "", phone: "" }],
      file: undefined,
    },
  });

  const selectedCountryId = watch("address.countryId");

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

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

  const onSubmit = async (values: CreateCompanyType) => {
    setIsPending(true);
    setError(null);

    const formData = new FormData();

    formData.append("name", values.name);
    // formData.append("address", JSON.stringify(values.address || {}));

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
    formData.append("phone", values.phone);
    formData.append("email", values.email);
    formData.append("cuit", values.cuit);
    formData.append("areaCode", values.areaCode ?? ""); // Añadir código de área
    // formData.append(
    //   "contacts",
    //   values.contacts ? JSON.stringify(values.contacts) : ""
    // );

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

    // for (const pair of formData.entries()) {
    //   console.log(`${pair[0]}:`, pair[1]);
    // }

    const response = await createCompany(formData);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Institución creada exitosamente");
      setIsPending(false);
      // Redirigir o realizar otra acción después de crear el perfil
      setTimeout(() => {
        router.refresh();
        router.replace("/admin/companies"); // Cambia la ruta según sea necesario
      }, 2000);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px]  md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Crear Institución</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        encType="multipart/form-data"
        noValidate
      >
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
              type="email"
              placeholder="ejemplo@ejemplo.com"
              spellCheck={false}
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
                <div className="flex flex-col w-full">
                  <input
                    {...register(`contacts.${i}.name`)}
                    placeholder="Nombre"
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                  />
                  {errors.contacts?.[i]?.name && (
                    <span className="text-red-500 text-sm">
                      {errors.contacts[i].name.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col w-full">
                  <input
                    {...register(`contacts.${i}.email`)}
                    type="email"
                    spellCheck={false}
                    placeholder="Email"
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                  />
                  {errors.contacts?.[i]?.email && (
                    <span className="text-red-500 text-sm">
                      {errors.contacts[i].email.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col w-full">
                  <input
                    {...register(`contacts.${i}.phone`)}
                    placeholder="Teléfono"
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
                  />
                  {errors.contacts?.[i]?.phone && (
                    <span className="text-red-500 text-sm">
                      {errors.contacts[i].phone.message}
                    </span>
                  )}
                </div>

                {fields.length > 1 && (
                  <button type="button" onClick={() => remove(i)}>
                    <MdDeleteForever size={30} color="red" />
                  </button>
                )}
              </div>
            ))}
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
            title={isPending ? "Creando..." : "Crear"}
            variant="primary"
            size="full"
            disabled={isPending}
          />
        </div>
      </form>

      {/* Enlace a otra página si es necesario */}
      {/* Por ejemplo, si deseas permitir que los usuarios regresen al inicio o a otra sección */}
      {/* 
      <div className="text-center text-sm mt-3 text-slate-
       500">
        <Link className="hover:text-slate-
       200" href={"/some-other-page"}>
           Regresar
         </Link> 
       </div> 
       */}
    </div>
  );
};
