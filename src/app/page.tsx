import Button from "@/components/button/Button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full min-h-screen">
      <h1 className="text-4xl font-bold text-center text-white">
        Bienvenido a HelpMe
      </h1>
      <p className="text-gray-400 text-center py-3 text-xl">
        HelpMe es una plataforma de ayuda para personas que necesitan ayuda
      </p>

      <Button
        title="Iniciar sesión"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        href="/login"
      />
    </div>
  );
}
