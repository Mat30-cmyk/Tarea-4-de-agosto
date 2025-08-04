export default async function Home() {
  const res = await fetch('http://localhost:3000/api/hola');
  const data = await res.json();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">¡Bienvenido a mi aplicación Next.js!</h1>
      <p className="mt-4 text-lg text-gray-700">{data.mensaje}</p>
    </div>
  );
};