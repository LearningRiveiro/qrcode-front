"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/interfaces";
import Link from "next/link";
import { MdDeleteOutline, MdEditSquare } from "react-icons/md";
import Button from "../button/Button";

// import Button from "../button/Button"; // Usa tu propio botón si lo tienes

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
          className="mt-5 block py-2 px-4 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-black mb-5 w-[350px]"
        />
        <button
          type="button"
          onClick={clearSearch}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Limpiar
        </button>
      </div>

      {/* Tabla */}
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
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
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
                  href={`/admin/products/edit/${product.id}`}
                  className="text-gray-400 hover:text-blue-500"
                  title="Editar"
                >
                  <MdEditSquare size={25} />
                </Link>
                <button
                  className="text-gray-400 hover:text-red-500"
                  //   className="bg-red-500 text-white px-2 py-1 rounded"
                  // onClick={() => onDelete(product.id)}
                  title="Eliminar"
                >
                  <MdDeleteOutline size={25} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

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
