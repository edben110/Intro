import Image from "next/image";

export default function Home() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-300">
      <div className="flex w-80 flex-col items-center justify-center rounded-lg bg-white p-6 shadow-xl">
        <div className="h-48 w-full rounded-md bg-gradient-to-br from-blue-400 to-green-500"></div>
        <h2 className="text-2xl font-bold text-gray-800">Card</h2>
        <p className="text-gray-600">
          Esta es una card con diseño moderno y sombra.
        </p>
        <span className="text-gray-800 justify-center h-5 w-10 rounded-md bg-gradient-to-br from-blue-400 to-green-500">hola</span>
      </div>
    </div>
  );
}
