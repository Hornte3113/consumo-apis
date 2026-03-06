"use client";
import { useState, FormEvent } from "react";
import axios from "axios";


interface Place {
  formattedAddress: string;
  rating?: number; 
  displayName?: {
    text: string;
    languageCode: string;
  };
}

export default function Home() {
  
  const [query, setQuery] = useState<string>("");
  const [lugares, setLugares] = useState<Place[]>([]); 
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);


  const buscarLugares = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query) return;

 
    setLoading(true);
    setError(null);
    setLugares([]);

    try {
      const respuesta = await axios.post("http://localhost:4000/api/buscar-lugares", {
        query: query,
      });

      // para vno hay resultados
      if (respuesta.data.places && respuesta.data.places.length > 0) {
        setLugares(respuesta.data.places);
      } else {
        setError("No se encontraron resultados para esta búsqueda.");
      }
    } catch (err) {
      setError(" Hubo un problema al conectar con el servidor. Por favor, intenta de nuevo más tarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50 text-gray-800">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-xl font-bold text-center mb-8 text-black-600">
          Busca un lugar, puede ser restaunte o algun punto de interes
        </h1>

        {/* busqueda*/}
        <form onSubmit={buscarLugares} className="flex gap-4 mb-8">
          <input
            type="text"
            className="flex-1 p-3 border border-gray-300  "
            placeholder="Ejemplo Restaurantes en suchiapa"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3  hover:bg-blue-700 transition"
          >
            Buscar
          </button>
        </form>

        {/* falta la animcion de carga*/}
       

        {/*  error */}
        {error && !loading && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-center">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* busqueda exitosa */}
        {!loading && !error && lugares.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lugares.map((lugar, index) => (
              <div key={index} className=" ">
                <h2 className="text-xl font-bold mb-2">
                  {lugar.displayName?.text || "Nombre no disponible"}
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  {lugar.formattedAddress}
                </p>
                {lugar.rating && (
                  <span className="">
                     Calificación: {lugar.rating}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}