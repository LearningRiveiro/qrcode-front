import FeaturedList from "@/components/products/FeaturedList";
import FeatureSection from "@/components/home/FeatureSection";

export default async function Home() {
  return (
    <div className="flex flex-col items-center justify-start w-full h-full bg-background text-foreground min-h-[calc(100vh-64px-72px)]">
      <div className="w-full text-center bg-primary-blue/10 dark:bg-primary-blue/20 py-16 mb-10 shadow-lg">
          <h1 className="text-5xl font-extrabold text-primary-blue dark:text-sky-400 mb-4">
            Tu Seguridad en un Código
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto px-4 text-gray-700 dark:text-gray-300">
            Una solución simple y eficaz para emergencias, diseñada para proteger a quienes más quieres.
          </p>
      </div>

      <FeatureSection />
      
      <div className="mt-10 mb-10 w-full max-w-7xl px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-secondary-blue dark:text-cyan-500">
          Productos Destacados
        </h2>
        <FeaturedList />
      </div>
    </div>
  );
}
