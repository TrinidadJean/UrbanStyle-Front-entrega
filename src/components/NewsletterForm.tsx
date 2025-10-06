"use client";
export default function NewsletterForm() {
  return (
    <section className="py-12 px-6 bg-white text-center">
      <h2 className="text-3xl font-bold mb-4">Manténgase informado sobre nuestras últimas ofertas</h2>
      <p className="mb-4">Enter your email address</p>
      <form className="flex justify-center gap-2">
        <input
          type="email"
          placeholder="Email address"
          className="border border-gray-300 rounded px-4 py-2 w-64"
        />
        <button type="submit" className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition">
          Suscribirse
        </button>
      </form>
    </section>
  );
}
