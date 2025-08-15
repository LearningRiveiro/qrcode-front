// "use client";

// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import Image from "next/image";
// import { ProductType, updateProductSchema, UpdateProductType } from "@/lib/zod";
// import { useRouter } from "next/navigation";
// import Button from "../button/Button";
// import { updateProduct } from "@/actions/product-actions";

// interface EditProductFormProps {
//   product: {
//     id: string;
//     name: string;
//     description?: string;
//     type: ProductType;
//     price: number;
//     stock: number;
//     isFeatured: boolean;
//     isOnSale: boolean;
//     discount?: number;
//     imageUrl?: string;
//     isActive?: boolean;
//   };
// }

// export const EditProductForm = ({ product }: EditProductFormProps) => {
//   const router = useRouter();
//   const [error, setError] = useState<string | null>(null);
//   const [message, setMessage] = useState<string | null>(null);
//   const [isPending, setIsPending] = useState(false);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(
//     product.imageUrl || null
//   );

//   const form = useForm<UpdateProductType>({
//     resolver: zodResolver(updateProductSchema),
//     defaultValues: {
//       name: product.name,
//       description: product.description || "",
//       type: product.type || ProductType.PHYSICAL,
//       price: product.price,
//       stock: product.stock,
//       discount: product.discount || 0.0,
//       isActive: product.isActive ?? false,
//       isFeatured: product.isFeatured ?? false,
//       isOnSale: product.isOnSale ?? false,
//     },
//   });

//   // Observar el valor de isOnSale directamente del formulario
//   const isOnSale = form.watch("isOnSale");

//   const onSubmit = async (values: UpdateProductType) => {
//     setIsPending(true);
//     setError(null);

//     const formData = new FormData();

//     // Agregar el ID del producto para la actualización
//     //formData.append("id", product.id);

//     if (values.file) {
//       formData.append("file", values.file as File);
//     }

//     formData.append("name", values.name || "");
//     formData.append("description", values.description || "");
//     formData.append("price", (values.price ?? 0).toString());
//     formData.append("type", values.type || ProductType.PHYSICAL);
//     formData.append("stock", (values.stock ?? 0).toString());

//     formData.append("isActive", values.isActive ? "true" : "false");

//     formData.append("isFeatured", values.isFeatured ? "true" : "false");

//     formData.append("isOnSale", values.isOnSale ? "true" : "false");

//     if (values.discount && values.discount > 0) {
//       formData.append("discount", values.discount.toString());
//     }

//     console.log("values: ", values);

//     const response = await updateProduct(product.id, formData);

//     setIsPending(false);

//     if (response.error) {
//       setError(response.error);
//     } else {
//       setMessage("Producto actualizado exitosamente");
//       setTimeout(() => {
//         router.replace("/admin/products");
//       }, 3000);
//     }
//   };

//   return (
//     <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] md:max-w-[800px] mx-auto bg-slate-800 text-white">
//       <h1 className="text-2xl font-bold text-center mb-5">Editar Producto</h1>

//       <form
//         onSubmit={form.handleSubmit(onSubmit)}
//         encType="multipart/form-data"
//       >
//         <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//           <div className="col-span-1 md:col-span-2">
//             <label className="mt-3 block text-sm font-medium">Nombre</label>
//             <input
//               type="text"
//               placeholder="Nombre del producto"
//               {...form.register("name")}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-700 text-white"
//             />
//             {form.formState.errors.name && (
//               <p className="mt-2 text-sm text-red-600">
//                 {form.formState.errors.name?.message}
//               </p>
//             )}
//           </div>

//           <div className="col-span-1 md:col-span-2 w-full h-full flex flex-col">
//             <label className="mt-3 block text-sm font-medium">
//               Descripción
//             </label>
//             <textarea
//               placeholder="Descripción del producto"
//               {...form.register("description")}
//               className="mt-1 bg-slate-700 text-white flex-1 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-none min-h-[120px]"
//             />
//             {form.formState.errors.description && (
//               <p className="mt-2 text-sm text-red-600">
//                 {form.formState.errors.description?.message}
//               </p>
//             )}
//           </div>

//           <div className="col-span-1 md:col-span-2">
//             <label className="mt-3 block text-sm font-medium">Tipo</label>
//             <select
//               {...form.register("type")}
//               className="mt-1 block w-full p-2 border border-gray-300 bg-slate-700 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//             >
//               <option value="">Seleccione un tipo</option>
//               <option value={ProductType.PHYSICAL}>Físico</option>
//               <option value={ProductType.VIRTUAL}>Virtual</option>
//               <option value={ProductType.SUSCRIPTION}>Suscripción</option>
//               <option value={ProductType.SHIPPING}>Envío</option>
//             </select>
//             {form.formState.errors.type && (
//               <p className="mt-2 text-sm text-red-600">
//                 {form.formState.errors.type?.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="mt-3 block text-sm font-medium">Precio</label>
//             <input
//               type="number"
//               step="0.01"
//               placeholder="0.00"
//               {...form.register("price", { valueAsNumber: true })}
//               className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//             />
//             {form.formState.errors.price && (
//               <p className="mt-2 text-sm text-red-600">
//                 {form.formState.errors.price?.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="mt-3 block text-sm font-medium">Stock</label>
//             <input
//               type="number"
//               placeholder="100"
//               {...form.register("stock", { valueAsNumber: true })}
//               className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//             />
//             {form.formState.errors.stock && (
//               <p className="mt-2 text-sm text-red-600">
//                 {form.formState.errors.stock?.message}
//               </p>
//             )}
//           </div>

//           <div className="col-span-1 md:col-span-2">
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   {...form.register("isActive")}
//                   className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
//                 />
//                 <span className="text-sm">Activo</span>
//               </label>
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   {...form.register("isFeatured")}
//                   className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
//                 />
//                 <span className="text-sm">Destacado</span>
//               </label>

//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   {...form.register("isOnSale")}
//                   className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
//                 />
//                 <span className="text-sm">En Oferta</span>
//               </label>
//             </div>
//           </div>

//           {isOnSale && (
//             <div className="col-span-1 md:col-span-2">
//               <label htmlFor="discount" className="block text-sm font-medium">
//                 Descuento (%)
//               </label>
//               <input
//                 id="discount"
//                 type="number"
//                 min={0}
//                 max={100}
//                 placeholder="Porcentaje de Descuento"
//                 {...form.register("discount", { valueAsNumber: true })}
//                 className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-slate-700 text-white focus:ring-indigo-500 focus:border-indigo-500"
//               />
//               {form.formState.errors.discount && (
//                 <p className="mt-2 text-sm text-red-600">
//                   {form.formState.errors.discount.message}
//                 </p>
//               )}
//             </div>
//           )}

//           <div className="col-span-1 md:col-span-2">
//             <label className="mt-3 block text-sm font-medium">
//               Imagen del Producto
//             </label>

//             {/* Mostrar imagen actual si existe */}
//             {product.imageUrl && !previewUrl?.startsWith("blob:") && (
//               <div className="mb-3">
//                 <p className="text-sm text-gray-400 mb-2">Imagen actual:</p>
//                 <Image
//                   width={100}
//                   height={100}
//                   src={product.imageUrl || "/placeholder.svg"}
//                   alt="Imagen actual del producto"
//                   className="w-32 h-32 object-cover rounded-lg mx-auto"
//                 />
//               </div>
//             )}

//             <input
//               type="file"
//               accept="image/*"
//               onChange={(e) => {
//                 const file = e.target.files?.[0];
//                 if (file) {
//                   form.setValue("file", file);
//                   const newPreviewUrl = URL.createObjectURL(file);
//                   setPreviewUrl(newPreviewUrl);
//                 }
//               }}
//               className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//             />

//             {/* Mostrar preview de nueva imagen */}
//             {previewUrl?.startsWith("blob:") && (
//               <div className="mt-3">
//                 <p className="text-sm text-gray-400 mb-2">Nueva imagen:</p>
//                 <Image
//                   width={100}
//                   height={100}
//                   src={previewUrl || "/placeholder.svg"}
//                   alt="Vista previa de la nueva imagen"
//                   className="w-32 h-32 object-cover rounded-lg mx-auto"
//                 />
//               </div>
//             )}

//             {form.formState.errors.file && (
//               <p className="mt-2 text-sm text-red-600">
//                 {form.formState.errors.file.message as string}
//               </p>
//             )}
//           </div>
//         </div>

//         <div className="w-full">
//           {error && (
//             <p className="mt-5 text-center p-2 rounded border border-red-600 text-red-600">
//               {error}
//             </p>
//           )}
//           {message && (
//             <p className="mt-5 text-center p-2 rounded border border-green-600 text-green-600">
//               {message}
//             </p>
//           )}
//         </div>

//         <div className="flex justify-around items-center gap-5 mt-5">
//           <Button
//             title="Cancelar"
//             variant="secondary"
//             size="md"
//             onClick={() => router.push(`/admin/products`)}
//           />
//           <Button
//             type="submit"
//             title={
//               isPending ? "Actualizando producto..." : "Actualizar Producto"
//             }
//             variant="primary"
//             size="md"
//             disabled={isPending}
//           />
//         </div>
//       </form>
//     </div>
//   );
// };

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { ProductType, updateProductSchema, UpdateProductType } from "@/lib/zod";
import { useRouter } from "next/navigation";
import { updateProduct } from "@/actions/product-actions";

interface EditProductFormProps {
  product: {
    id: string;
    name: string;
    description?: string;
    type: ProductType;
    price: number;
    stock: number;
    isFeatured: boolean;
    isOnSale: boolean;
    discount?: number;
    image?: string;
    isActive?: boolean;
    isDeleted?: boolean;
  };
}

export const EditProductForm = ({ product }: EditProductFormProps) => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    product.image || null
  );

  const form = useForm<UpdateProductType>({
    resolver: zodResolver(updateProductSchema),
    defaultValues: {
      id: product.id, // ✅ Agregado el ID
      name: product.name,
      description: product.description || "",
      type: product.type,
      price: product.price,
      stock: product.stock,
      discount: product.discount || 0,
      isActive: product.isActive,
      isFeatured: product.isFeatured ?? false,
      isOnSale: product.isOnSale ?? false,
      isDeleted: product.isDeleted ?? false,
      file: undefined,
    },
    mode: "onChange", // ✅ Validación en tiempo real
  });

  // Observar el valor de isOnSale directamente del formulario
  const isOnSale = form.watch("isOnSale"); // ✅ Validación en tiempo real

  const onSubmit = async (values: UpdateProductType) => {
    console.log("Valores del formulario:", values);
    console.log("Errores del formulario:", form.formState.errors);

    setIsPending(true);
    setError(null);
    // setIsPending(false);

    // const formData = new FormData();
    // formData.append("isFeatured", values.isFeatured ? "true" : "false");

    // formData.forEach((value, key) => {
    //   console.log(`${key}:`, value);
    //   console.log(typeof value);
    // });

    try {
      const formData = new FormData();

      if (values.file) {
        formData.append("file", values.file as File);
      }

      formData.append("name", values.name || "");
      formData.append("description", values.description || "");
      formData.append("price", (values.price ?? 0).toString());
      formData.append("type", values.type || ProductType.PHYSICAL);
      formData.append("stock", (values.stock ?? 0).toString());

      if (values.isActive) formData.append("isActive", "true");
      if (values.isFeatured) formData.append("isFeatured", "true");
      if (values.isOnSale) formData.append("isOnSale", "true");
      if (values.isDeleted) formData.append("isDeleted", "true");

      if (values.discount && values.discount > 0) {
        formData.append("discount", values.discount.toString());
      }

      // formData.forEach((value, key) => {
      //   console.log(`${key}:`, value);
      //   console.log(typeof value);
      // });

      const data = await updateProduct(product.id, formData);

      if (data.error) {
        setError("Error al actualizar el producto");
        return;
      }

      setMessage("Producto actualizado exitosamente");
      setTimeout(() => {
        router.replace("/admin/products");
      }, 2000);
    } catch (err) {
      console.log(err);
      setError("Error al actualizar el producto");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="w-full border border-slate-700 shadow-lg rounded p-5 sm:max-w-[400px] md:max-w-[800px] mx-auto bg-slate-800 text-white">
      <h1 className="text-2xl font-bold text-center mb-5">Editar Producto</h1>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Nombre */}
          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">Nombre *</label>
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

          {/* Descripción */}
          <div className="col-span-1 md:col-span-2 w-full h-full flex flex-col">
            <label className="mt-3 block text-sm font-medium">
              Descripción
            </label>
            <textarea
              placeholder="Descripción del producto"
              {...form.register("description")}
              className="mt-1 bg-slate-700 text-white flex-1 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-none min-h-[120px]"
            />
            {form.formState.errors.description && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.description?.message}
              </p>
            )}
          </div>

          {/* Tipo */}
          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">Tipo *</label>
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

          {/* Precio */}
          <div>
            <label className="mt-3 block text-sm font-medium">Precio *</label>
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

          {/* Stock */}
          <div>
            <label className="mt-3 block text-sm font-medium">Stock *</label>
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

          {/* Checkboxes */}
          <div className="col-span-1 md:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...form.register("isActive")}
                  className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-sm">Activo</span>
              </label>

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
                  className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-sm">En Oferta</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...form.register("isDeleted")}
                  className="mr-2 w-4 h-4 text-indigo-600 bg-slate-700 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-sm">Eliminado</span>
              </label>
            </div>
          </div>

          {/* Descuento - Solo si está en oferta */}
          {isOnSale && (
            <div className="col-span-1 md:col-span-2">
              <label htmlFor="discount" className="block text-sm font-medium">
                Descuento (%) *
              </label>
              <input
                id="discount"
                type="number"
                min={1}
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

          {/* Imagen */}
          <div className="col-span-1 md:col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Imagen del Producto
            </label>

            {/* Mostrar imagen actual si existe */}
            {product.image && !previewUrl?.startsWith("blob:") && (
              <div className="mb-3">
                {/* <p className="text-sm text-gray-400 mb-2">Imagen actual:</p> */}
                <Image
                  width={100}
                  height={100}
                  src={product.image || "/placeholder.svg"}
                  alt="Imagen actual del producto"
                  className="w-32 h-32 object-cover rounded-lg mx-auto"
                />
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  form.setValue("file", file, { shouldValidate: true }); // ✅ Trigger validation
                  const newPreviewUrl = URL.createObjectURL(file);
                  setPreviewUrl(newPreviewUrl);
                }
              }}
              className="mt-1 bg-slate-700 text-white block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />

            {/* Mostrar preview de nueva imagen */}
            {previewUrl?.startsWith("blob:") && (
              <div className="mt-3">
                {/* <p className="text-sm text-gray-400 mb-2">Nueva imagen:</p> */}
                <Image
                  width={100}
                  height={100}
                  src={previewUrl || "/placeholder.svg"}
                  alt="Vista previa de la nueva imagen"
                  className="w-32 h-32 object-cover rounded-lg mx-auto"
                />
              </div>
            )}

            {form.formState.errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.file.message as string}
              </p>
            )}
          </div>
        </div>

        {/* Mensajes de error y éxito */}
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

        {/* Botones */}
        <div className="flex justify-around items-center gap-5 mt-5">
          <button
            type="button"
            onClick={() => router.push(`/admin/products`)}
            disabled={isPending}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Actualizando producto..." : "Actualizar Producto"}
          </button>
        </div>
      </form>
    </div>
  );
};
