import FeaturedList from "@/components/products/FeaturedList";

export default async function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-gray-800 py-2">
      <h1 className="text-3xl text-center mb-10">Home Page HelpMe</h1>
      <FeaturedList />
    </div>
  );
}
