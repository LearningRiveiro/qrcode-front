// import AdminOrdersPage from "@/components/order/AdminOrdersPage";
// // import AdminOrdersList from "@/components/order/AdminOrderList";

// import React from "react";

// const AdminOrdersPage = async () => {
//   return (
//     <div>
//       <AdminOrdersPage />
//     </div>
//   );
// };

// export default AdminOrdersPage;
"use client";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { getAdminOrders } from "@/actions/order-action";
import AdminOrdersList from "@/components/order/AdminOrderList";
import Button from "@/components/button/Button";

const LIMIT = Number(process.env.NEXT_PUBLIC_ITEMS_PER_PAGE) || 10;

const AdminOrdersPage = () => {
  const [status, setStatus] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [page, setPage] = useState(1);
  const [debouncedCompanyName] = useDebounce(companyName, 500);

  const [orders, setOrders] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const [isLoading, setIsLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    const { data } = await getAdminOrders({
      status: status || undefined,
      companyName: debouncedCompanyName || undefined,
      page,
      limit: LIMIT,
    });

    if (data) {
      setOrders(data.data);
      setTotalPages(data.totalPages || 1);
    }
    setIsLoading(false);
  }, [status, debouncedCompanyName, page]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const clearSearch = () => {
    setCompanyName("");
    setStatus("");
    setPage(1);
  };

  return (
    <div className="container mx-auto">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-white">
          <p className="text-xl animate-pulse">Cargando órdenes...</p>
        </div>
      ) : (
        <>
          <h1 className="text-white text-2xl md:text-3xl font-bold text-center my-6">
            Administración de Órdenes
          </h1>

          {/* Filtros */}
          <div className="flex gap-4   md:flex-row  flex-wrap justify-center items-center p-2">
            <input
              type="text"
              placeholder="Buscar por compañía"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                setPage(1);
              }}
              className="p-2 rounded bg-white text-black w-full max-w-[80%] md:w-1/3"
            />

            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="p-2 rounded bg-white text-black w-full max-w-[80%] md:w-1/4"
            >
              <option value="">Todos los estados</option>
              <option value="PENDING">Pendiente</option>
              <option value="COMPLETED">Completada</option>
            </select>

            <Button
              type="button"
              size="full"
              onClick={clearSearch}
              variant="success"
              title="Limpiar"
              className="w-full max-w-[80%] md:w-1/8"
            />

            <div className="flex p-2 gap-4 flex-row-reverse md:flex-row  flex-wrap justify-center items-center  w-full">
              <div className="w-[80%] md:w-auto">
                <Button
                  title="Venta Qrs"
                  variant="primary"
                  size="full"
                  href="/admin/orders/create"
                />
              </div>
              <div className="w-[80%] md:w-auto">
                <Button
                  title="Renovar Suscripciones"
                  variant="primary"
                  size="full"
                  href="/admin/orders/create/suscription"
                  className="text-small"
                />
              </div>
            </div>
          </div>

          {/* Lista de órdenes */}
          <AdminOrdersList orders={orders} refreshOrders={fetchOrders} />

          {/* Paginación */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded text-sm"
            >
              Anterior
            </button>

            <span className="text-white text-sm font-medium">
              Página {page} de {totalPages}
            </span>

            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminOrdersPage;
