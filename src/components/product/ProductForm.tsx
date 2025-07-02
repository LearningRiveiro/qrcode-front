"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";

// Enum para tipos de producto
enum ProductType {
  PHYSICAL = "PHYSICAL",
  VIRTUAL = "VIRTUAL",
  SUSCRIPTION = "SUSCRIPTION",
  SHIPPING = "SHIPPING",
}

// Schema de validación con Zod
const productSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  description: z
    .string()
    .max(500, "La descripción no puede exceder 500 caracteres")
    .optional()
    .or(z.literal("")),
  price: z
    .number()
    .min(0, "El precio debe ser mayor o igual a 0")
    .max(999999, "El precio es demasiado alto"),
  stock: z
    .number()
    .int("El stock debe ser un número entero")
    .min(0, "El stock no puede ser negativo")
    .default(0),
  type: z.nativeEnum(ProductType, {
    errorMap: () => ({ message: "Selecciona un tipo de producto válido" }),
  }),
  imageUrl: z
    .string()
    .url("Debe ser una URL válida")
    .optional()
    .or(z.literal("")),
  imageFile: z.any().optional(), // Para el archivo de imagen
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isOnSale: z.boolean().default(false),
  discount: z
    .number()
    .int("El descuento debe ser un número entero")
    .min(0, "El descuento no puede ser negativo")
    .max(100, "El descuento no puede ser mayor a 100%")
    .optional()
    .or(z.literal(0)),
  slug: z
    .string()
    .min(1, "El slug es requerido")
    .max(100, "El slug no puede exceder 100 caracteres")
    .regex(
      /^[a-z0-9-]+$/,
      "El slug solo puede contener letras minúsculas, números y guiones"
    ),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function ProductForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      stock: 0,
      isActive: true,
      isFeatured: false,
      isOnSale: false,
      discount: 0,
      type: ProductType.PHYSICAL,
    },
  });

  // Watch para generar slug automáticamente
  const watchedName = watch("name");
  console.log(watchedName);
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // Actualizar slug cuando cambie el nombre
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = generateSlug(name);
    setValue("slug", slug);
  };

  // Manejar selección de archivo de imagen
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tipo de archivo
      if (!file.type.startsWith("image/")) {
        setSubmitMessage({
          type: "error",
          message: "Por favor selecciona un archivo de imagen válido",
        });
        return;
      }

      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setSubmitMessage({
          type: "error",
          message: "El archivo es demasiado grande. Máximo 5MB permitido",
        });
        return;
      }

      setSelectedFile(file);

      // Crear preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Limpiar URL manual si se selecciona archivo
      setValue("imageUrl", "");
      setSubmitMessage(null);
    }
  };

  // Limpiar archivo seleccionado
  const clearSelectedFile = () => {
    setSelectedFile(null);
    setImagePreview(null);
    const fileInput = document.getElementById("imageFile") as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  // Subir imagen a servidor
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("image", file);

    // Aquí harías la llamada a tu API de subida de imágenes
    // const response = await fetch('/api/upload', {
    //   method: 'POST',
    //   body: formData
    // })
    // const data = await response.json()
    // return data.url

    // Simulación - en producción reemplaza con tu lógica de subida
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`https://ejemplo.com/uploads/${file.name}`);
      }, 1000);
    });
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      let imageUrl = data.imageUrl;

      // Si hay un archivo seleccionado, subirlo primero
      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile);
      }

      // Limpiar campos opcionales vacíos
      const cleanData = {
        ...data,
        description: data.description || undefined,
        imageUrl: imageUrl || undefined,
        discount: data.discount || 0,
      };

      console.log("Datos del producto:", cleanData);

      // Aquí harías la llamada a tu API
      // const response = await fetch('/api/products', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(cleanData)
      // })

      // Simulación de envío exitoso
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitMessage({
        type: "success",
        message: "Producto creado exitosamente",
      });

      reset();
      clearSelectedFile();
    } catch (error) {
      console.error(error);
      setSubmitMessage({
        type: "error",
        message: "Error al crear el producto. Inténtalo de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto p-6 bg-gray-800 rounded-lg shadow-xl border border-gray-700">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Crear Nuevo Producto
        </h1>

        {submitMessage && (
          <div
            className={`mb-6 p-4 rounded-md ${
              submitMessage.type === "success"
                ? "bg-green-900/50 text-green-300 border border-green-700"
                : "bg-red-900/50 text-red-300 border border-red-700"
            }`}
          >
            {submitMessage.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Información básica */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Nombre del Producto *
              </label>
              <input
                {...register("name")}
                onChange={(e) => {
                  register("name").onChange(e);
                  handleNameChange(e);
                }}
                type="text"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                placeholder="Ingresa el nombre del producto"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="slug"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Slug *
              </label>
              <input
                {...register("slug")}
                type="text"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                placeholder="slug-del-producto"
              />
              {errors.slug && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.slug.message}
                </p>
              )}
            </div>
          </div>

          {/* Descripción */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Descripción
            </label>
            <textarea
              {...register("description")}
              rows={4}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
              placeholder="Describe el producto (opcional)"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-400">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Precio y Stock */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Precio *
              </label>
              <input
                {...register("price", { valueAsNumber: true })}
                type="number"
                step="0.01"
                min="0"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                placeholder="0.00"
              />
              {errors.price && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="stock"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Stock
              </label>
              <input
                {...register("stock", { valueAsNumber: true })}
                type="number"
                min="0"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                placeholder="0"
              />
              {errors.stock && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.stock.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="type"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Tipo de Producto *
              </label>
              <select
                {...register("type")}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={ProductType.PHYSICAL}>Físico</option>
                <option value={ProductType.VIRTUAL}>Virtual</option>
                <option value={ProductType.SUSCRIPTION}>Suscripción</option>
                <option value={ProductType.SHIPPING}>Envío</option>
              </select>
              {errors.type && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.type.message}
                </p>
              )}
            </div>
          </div>

          {/* Imagen del producto */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white">
              Imagen del Producto
            </h3>

            {/* Selector de archivo */}
            <div>
              <label
                htmlFor="imageFile"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Seleccionar Archivo de Imagen
              </label>
              <input
                id="imageFile"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="mt-1 text-xs text-gray-400">
                Formatos soportados: JPG, PNG, GIF. Tamaño máximo: 5MB
              </p>
            </div>

            {/* Vista previa de imagen */}
            {imagePreview && (
              <div className="relative">
                <p className="text-sm font-medium text-gray-300 mb-2">
                  Vista previa:
                </p>
                <div className="relative w-48 h-48 bg-gray-700 rounded-lg overflow-hidden">
                  <Image
                    src={imagePreview}
                    alt="Vista previa"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearSelectedFile}
                    className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                  >
                    ×
                  </button>
                </div>
              </div>
            )}

            {/* Separador */}
            {!selectedFile && (
              <div className="flex items-center">
                <div className="flex-grow border-t border-gray-600"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm">
                  o
                </span>
                <div className="flex-grow border-t border-gray-600"></div>
              </div>
            )}

            {/* URL de imagen manual */}
            {!selectedFile && (
              <div>
                <label
                  htmlFor="imageUrl"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  URL de la Imagen
                </label>
                <input
                  {...register("imageUrl")}
                  type="url"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                  placeholder="https://ejemplo.com/imagen.jpg"
                />
                {errors.imageUrl && (
                  <p className="mt-1 text-sm text-red-400">
                    {errors.imageUrl.message}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Descuento */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="discount"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Descuento (%)
              </label>
              <input
                {...register("discount", { valueAsNumber: true })}
                type="number"
                min="0"
                max="100"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                placeholder="0"
              />
              {errors.discount && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.discount.message}
                </p>
              )}
            </div>
          </div>

          {/* Checkboxes */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white">
              Configuración del Producto
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  {...register("isActive")}
                  type="checkbox"
                  className="rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-800"
                />
                <span className="text-sm text-gray-300">Producto Activo</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  {...register("isFeatured")}
                  type="checkbox"
                  className="rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-800"
                />
                <span className="text-sm text-gray-300">
                  Producto Destacado
                </span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  {...register("isOnSale")}
                  type="checkbox"
                  className="rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-800"
                />
                <span className="text-sm text-gray-300">En Oferta</span>
              </label>
            </div>
          </div>

          {/* Botones */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-500 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-md transition duration-200 flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Creando Producto...
                </>
              ) : (
                "Crear Producto"
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                reset();
                clearSelectedFile();
              }}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-md transition duration-200"
            >
              Limpiar Formulario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
