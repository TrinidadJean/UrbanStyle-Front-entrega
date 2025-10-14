"use client";

export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-75"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/34127451/pexels-photo-34127451.jpeg')",
        }}
      />

      {/* Capa de oscurecimiento en degradado */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Contenido */}
      <div className="relative z-10 text-center px-6 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wider">
          Urban Style
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200">
          Ropa urbana que inspira actitud, estilo y autenticidad.
        </p>
        <a
          href="/products"
          className="mt-6 inline-block px-6 py-3 border border-white text-white hover:bg-white hover:text-black transition duration-300 rounded"
        >
          Explorar colección
        </a>
      </div>
    </section>
  );
}
