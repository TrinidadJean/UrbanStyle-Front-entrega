"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Product } from "../services/product.types"; 
import { PulseLoader } from "react-spinners";
export default function NewCollection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/products");
        const data = await res.json();
        setProducts(data.slice(0, 4)); // solo 4 productos
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-gray-700">
      <PulseLoader color="#000000" size={15} margin={8} />
      <p className="mt-4 text-black">Cargando productos...</p>
    </div>
  );
}

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-semibold mb-8 text-center tracking-wide uppercase">
        NeW collection 
      </h2>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <div className="w-full h-64 bg-gray-100 relative">
              <img
                src={product.image_url}
                alt={product.name}
                className="object-cover w-full h-full"
              />
            </div>

            <div className="p-4 text-center">
              <h3 className="font-semibold text-gray-800 truncate">
                {product.name}
              </h3>
              <p className="text-gray-600 text-sm mt-1">${product.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Botón View All */}
      <div className="flex justify-center mt-10">
        <Link
          href="/products"
          className="px-8 py-2.5 border border-gray-900 rounded-full text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
        >
          View All
        </Link>
      </div>
    </section>
  );
}
