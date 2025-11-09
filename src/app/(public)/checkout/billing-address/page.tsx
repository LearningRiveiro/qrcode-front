import { listCountries } from "@/actions/countries-actions";
import { BillingAddressForm } from "@/components/address/BillingForm";

const BillingAddressPage = async () => {
  const countries = await listCountries();

  if (!countries) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-6 bg-gray-50 dark:bg-gray-900">
        <p className="text-2xl text-slate-500 dark:text-slate-400">
          No se pudo cargar la lista de países.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-130px)] justify-start p-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8 w-full">
        <h1 className="text-3xl text-center pb-5 text-gray-900 dark:text-white">
          Dirección de Facturación
        </h1>
        <hr className="border-gray-300 dark:border-gray-600 mb-12" />

        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
          <BillingAddressForm countries={countries} />
        </div>
      </div>
    </div>
  );
};

export default BillingAddressPage;
