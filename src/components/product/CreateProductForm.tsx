"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
import Image from "next/image";
import { createProductSchema, CreateProductType, ProductType } from "@/lib/zod";
import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { createProduct } from "@/actions/product-actions";
// >>> CORRECCIÓN DE IMPORTS
import { getPlansForProductForm } from "@/actions/plans-action"; // USAMOS LA NUEVA FUNCIÓN
import { SuscriptionPlan } from "@/lib/interfaces/index";
// <<< FIN CORRECCIÓN DE IMPORTS

export const CreateProductForm = () => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isOnSale, setIsOnSale] = useState(false);
  
  // >>> AGREGADO ESTADO PARA PLANES
  const [plans, setPlans] = useState<SuscriptionPlan[]>([]);
  // <<< FIN AGREGADO

  // >>> AGREGADO FETCH DE PLANES
  useEffect(() => {
    const fetchPlans = async () => {
      // USAMOS LA NUEVA FUNCIÓN DEDICADA
      const { plans: fetchedPlans, ok, error }: any = await getPlansForProductForm(); 
      if (ok) {
        setPlans(fetchedPlans);
      }
      if (error) {
        console.error("Error al cargar planes:", error);
      }
    };
    fetchPlans();
  }, []);
  // <<< FIN AGREGADO FETCH DE PLANES

  const form = useForm<CreateProductType>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      name: "",
      description: "",
      type: ProductType.PHYSICAL,
      price: 0.0,
      stock: 1,
      isFeatured: false,
      isOnSale: false,
      discount: 0.0,
    },
  });

  const handleOnSaleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsOnSale(e.target.checked);
  };

  const onSubmit = async (values: CreateProductType) => {
    setIsPending(true);
    setError(null);

    const formData = new FormData();
    if (values.file) {
      formData.append("file", values.file as File);
    }

    formData.append("name", values.name);
    formData.append("description", values.description || "");
    formData.append("price", (values.price ?? 0).toString());
    formData.append("type", values.type);
    formData.append("stock", (values.stock ?? 0).toString());
    
    // >>> AGREGADO suscriptionPlanId a formData
    if (values.suscriptionPlanId) {
        formData.append("suscriptionPlanId", values.suscriptionPlanId);
    }
    // <<< FIN AGREGADO suscriptionPlanId a formData

    if (values.isFeatured) {
      formData.append("isFeatured", "true");
    }

    if (values.isOnSale) {
      formData.append("isOnSale", "true");
    }

    if (values.discount && values.discount > 0) {
      formData.append("discount", values.discount.toString());
    }

    const response = await createProduct(formData);
    // for (const pair of formData.entries()) {
    //   console.log(pair[0], pair[1]);
    // }

    setMessage("Producto creado exitosamente");
    setIsPending(false);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Producto creado exitosamente");
      setIsPending(false);
      // Redirigir o realizar otra acción después de crear el perfil
      setTimeout(() => {
        router.replace("/admin/products"); // Cambia la ruta según sea necesario
      }, 3000);
    }
  };


  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Crear Producto</h1>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Nombre del producto"
              {...form.register("name")}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
            />
            {form.formState.errors.name && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.name?.message}
              </p>
            )}
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Descripción
            </label>
            <textarea
              placeholder="Descripción del producto"
              {...form.register("description")}
              rows={4}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-vertical"
            />
            {form.formState.errors.description && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.description?.message}
              </p>
            )}
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">Tipo</label>
            <select
              {...form.register("type")}
              className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un tipo</option>
              <option value={ProductType.PHYSICAL}>Físico</option>
              <option value={ProductType.VIRTUAL}>Virtual</option>
              <option value={ProductType.SUSCRIPTION}>Suscripción</option>
              <option value={ProductType.SHIPPING}>Envío</option>
            </select>
            {form.formState.errors.type && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.type?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Precio</label>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              {...form.register("price", { valueAsNumber: true })}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.price && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.price?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Stock</label>
            <input
              type="number"
              placeholder="100"
              {...form.register("stock", { valueAsNumber: true })}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {form.formState.errors.stock && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.stock?.message}
              </p>
            )}
          </div>
          
          {/* Selector de Plan de Suscripción */}
          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Plan de Suscripción (Opcional para Virtual/Suscripción)
            </label>
            <select
              {...form.register("suscriptionPlanId")}
              className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Seleccione un plan</option>
              {plans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.type} - {plan.price}
                </option>
              ))}
            </select>
            {form.formState.errors.suscriptionPlanId && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.suscriptionPlanId.message as string}
              </p>
            )}
          </div>
          {/* Fin Selector de Plan de Suscripción */}


          <div className="col-span-1 md:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...form.register("isFeatured")}
                  className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-sm">Destacado</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...form.register("isOnSale")}
                  onChange={handleOnSaleChange}
                  className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-sm">En Oferta</span>
              </label>
            </div>
          </div>

          {isOnSale && (
            <div className="col-span-1 md:col-span-2">
              <label htmlFor="discount" className="block text-sm font-medium">
                Descuento (%)
              </label>
              <input
                id="discount"
                type="number"
                min={0}
                max={100}
                placeholder="Porcentaje de Descuento"
                {...form.register("discount", { valueAsNumber: true })}
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-slate-700 text-white focus:ring-indigo-500 focus:border-indigo-500"
              />
              {form.formState.errors.discount && (
                <p className="mt-2 text-sm text-red-600">
                  {form.formState.errors.discount.message}
                </p>
              )}
            </div>
          )}

          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Imagen del Producto
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  form.setValue("file", file);
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl);
                }
              }}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {previewUrl && (
              <Image
                width={100}
                height={100}
                src={previewUrl || "/placeholder.svg"}
                alt="Vista previa de la imagen"
                className="mt-3 w-32 h-32 object-cover rounded-lg mx-auto"
              />
            )}
            {form.formState.errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.file.message as string}
              </p>
            )}
          </div>
        </div>

        <div className="w-full">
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

        <div className="flex justify-around items-center gap-5 mt-5">
          <Button
            title="Cancelar"
            variant="secondary"
            size="md"
            onClick={() => router.push(`/admin/products`)}
          />
          <Button
            type="submit"
            title={isPending ? "Creando producto..." : "Crear Producto"}
            variant="primary"
            size="md"
            disabled={isPending}
          />
        </div>
      </form>
    </div>
  );
};