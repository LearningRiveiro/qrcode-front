"use client";

import type React from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/interfaces";
import Link from "next/link";
import { MdDeleteOutline, MdEditSquare } from "react-icons/md";
import Button from "../button/Button";
import Swal from "sweetalert2";
import { redirect } from "next/navigation";
import { deleteProduct } from "@/actions/product-actions";

interface Props {
  products: Product[];
}

const PRODUCTS_PER_PAGE = Number(process.env.NEXT_PUBLIC_ITEMS_PER_PAGE) || 10;

const AdminProductsTable = ({ products }: Props) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [currentPage, setCurrentPage] = useState(1);

  // Búsqueda
  useEffect(() => {
    const results = products.filter((product) =>
      product.name.toLowerCase().startsWith(searchTerm.toLowerCase())
    );
    setFilteredProducts(results);
    setCurrentPage(1);
  }, [searchTerm, products]);

  // Paginación
  const indexOfLast = currentPage * PRODUCTS_PER_PAGE;
  const indexOfFirst = indexOfLast - PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setFilteredProducts(products);
    setCurrentPage(1);
  };

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Estas seguro?",
      text: "Vas a eliminar un producto",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      width: "350px",
      customClass: {
        popup: "w-[350px] mx-auto m-0",
      },
    });

    if (result.isConfirmed) {
      const response = await deleteProduct(id);

      if (response.error) {
        console.error("Error al eliminar el producto:", response.error);
        Swal.fire({
          title: "Error!",
          text: "Error al eliminar el producto",
          icon: "error",
          width: "350px",
          customClass: {
            popup: "w-[350px] mx-auto m-0",
          },
        });
      } else {
        Swal.fire({
          title: "Eliminado",
          text: "El producto fue eliminado exitosamente",
          icon: "success",
          width: "350px",
          timer: 2000,
          customClass: {
            popup: "w-[350px] mx-auto m-0",
          },
        });
        redirect(`/admin/products`);
      }
    }
  };

  const paginate = (page: number) => setCurrentPage(page);

  return (
    <div className="flex flex-col items-center w-full sm:min-w-[400px]">
      {/* Buscador */}
      <div className="flex items-center justify-center gap-5 w-full">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={searchTerm}
          onChange={handleSearch}
          className="mt-5 block py-2 px-4 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-black mb-5 w-[350px] max-w-full"
        />
        <button
          type="button"
          onClick={clearSearch}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Limpiar
        </button>
      </div>

      {/* Tabla para desktop */}
      <div className="hidden md:block w-full">
        <table className="w-full bg-slate-800 shadow-md rounded-lg overflow-auto">
          <thead className="text-xs text-gray-100 uppercase bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left font-bold">Imagen</th>
              <th className="px-2 py-3 text-left font-bold">Nombre</th>
              <th className="px-2 py-3 text-left font-bold">Tipo</th>
              <th className="px-2 py-3 text-left font-bold">Precio</th>
              <th className="px-2 py-3 text-left font-bold">Stock</th>
              <th className="px-2 py-3 text-left font-bold">Activo</th>
              <th className="px-2 py-3 text-left font-bold">Destacado</th>
              <th className="px-2 py-3 text-left font-bold">En oferta</th>
              <th className="px-2 py-3 text-left font-bold">Descuento</th>
              <th className="px-2 py-3 text-left font-bold">Creado</th>
              <th className="px-2 py-3 text-left font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentProducts.map((product, idx) => (
              <tr
                key={product.id}
                className={`${
                  idx % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
                } text-gray-200 hover:bg-slate-600 transition-colors duration-200`}
              >
                <td className="p-2">
                  {product.image ? (
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={40}
                      height={40}
                      className="object-cover rounded"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gray-400 rounded" />
                  )}
                </td>
                <td className="p-2">{product.name}</td>
                <td className="p-2">{product.type}</td>
                <td className="p-2">${product.price.toFixed(2)}</td>
                <td className="p-2">{product.stock}</td>
                <td className="p-2">
                  <input type="checkbox" checked={product.isActive} readOnly />
                </td>
                <td className="p-2">{product.isFeatured ? "✅" : ""}</td>
                <td className="p-2">{product.isOnSale ? "✅" : ""}</td>
                <td className="p-2">
                  {product.isOnSale ? `${product.discount}%` : "-"}
                </td>
                <td className="p-2">
                  {new Date(product.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4 flex gap-5 items-center h-full">
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="text-gray-400 hover:text-blue-500"
                    title="Editar"
                  >
                    <MdEditSquare size={25} />
                  </Link>
                  {product.isDeleted === false && (
                    <button
                      className="text-gray-400 hover:text-red-500"
                      title="Eliminar"
                    >
                      <MdDeleteOutline
                        size={25}
                        onClick={() => handleDelete(product.id)}
                      />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tarjetas para mobile */}
      <div className="block md:hidden w-full space-y-4">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="bg-slate-800 rounded-lg p-4 shadow-md border border-slate-700"
          >
            {/* Header de la tarjeta con imagen y nombre */}
            <div className="flex items-start gap-4 mb-3">
              <div className="flex-shrink-0">
                {product.image ? (
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={60}
                    height={60}
                    className="object-cover rounded"
                  />
                ) : (
                  <div className="w-15 h-15 bg-gray-400 rounded" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white truncate">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-300">{product.type}</p>
              </div>
            </div>

            {/* Información del producto */}
            <div className="grid grid-cols-3 gap-3 mb-4 text-sm">
              <div>
                <span className="text-gray-400">Precio:</span>
                <p className="text-white font-medium">
                  ${product.price.toFixed(2)}
                </p>
              </div>
              <div>
                <span className="text-gray-400">Stock:</span>
                <p className="text-white font-medium">{product.stock}</p>
              </div>
              <div>
                <span className="text-gray-400">Activo:</span>
                <p className="text-white">
                  <input
                    type="checkbox"
                    checked={product.isActive}
                    readOnly
                    className="ml-1"
                  />
                </p>
              </div>
              <div>
                <span className="text-gray-400">Destacado:</span>
                <p className="text-white">{product.isFeatured ? "✅" : "❌"}</p>
              </div>
              <div>
                <span className="text-gray-400">En oferta:</span>
                <p className="text-white">{product.isOnSale ? "✅" : "❌"}</p>
              </div>
              <div>
                <span className="text-gray-400">Descuento:</span>
                <p className="text-white">
                  {product.isOnSale ? `${product.discount}%` : "-"}
                </p>
              </div>
            </div>

            {/* Fecha de creación */}
            <div className="mb-4 text-sm">
              <span className="text-gray-400">Creado:</span>
              <p className="text-white">
                {new Date(product.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* Acciones */}
            <div className="flex justify-end gap-4 pt-3 border-t border-slate-700">
              <Link
                href={`/admin/products/${product.id}/edit`}
                className="flex items-center gap-2 text-gray-400 hover:text-blue-500 transition-colors"
                title="Editar"
              >
                <MdEditSquare size={20} />
                <span className="text-sm">Editar</span>
              </Link>
              <button
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Eliminar"
              >
                <MdDeleteOutline size={20} />
                <span className="text-sm">Eliminar</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación */}
      <div className="flex justify-center mt-10 gap-2">
        <Button
          type="button"
          size="sm"
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded ${
            currentPage === 1
              ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              : "bg-blue-600 text-white"
          }`}
        >
          Anterior
        </Button>
        <span className="text-white p-4">
          Página {currentPage} de {totalPages}
        </span>
        <Button
          type="button"
          size="sm"
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded ${
            currentPage === totalPages
              ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              : "bg-blue-600 text-white"
          }`}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
};

export default AdminProductsTable;
