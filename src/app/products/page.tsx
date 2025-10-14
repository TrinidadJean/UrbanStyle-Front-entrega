"use client";

import { useEffect, useState } from "react";
import { Product } from "../../services/product.types";
import { getProductsPaginated } from "../../services/product";
import { PulseLoader } from "react-spinners";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, [page]);

  const loadProducts = async () => {
    setLoading(true);
    const data = await getProductsPaginated(page);
    setProducts((prev) => {
      const combined = [...prev, ...data];
      const unique = combined.filter(
        (p, index, self) => index === self.findIndex((t) => t.id === p.id)
      );
      return unique;
    });
    setLoading(false);
  };

  const handleSizeClick = (size: string) => {
    setSelectedSize(size);
  };

  return (
    <div className="px-6 lg:px-16 py-10 bg-white text-black">
      <h2 className="text-3xl font-extrabold mb-10 text-center tracking-tight">
        Colección Exclusiva
      </h2>

      {/* Grid de productos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.03 }}
            className="relative bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200 group cursor-pointer"
            onClick={() => setSelectedProduct(p)}
          >
            <div className="overflow-hidden">
              <img
                src={p.image_url}
                alt={p.name}
                className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-base uppercase tracking-wide">
                {p.name}
              </h3>
            </div>
            <motion.div
              className="absolute inset-0 bg-black bg-opacity-70 text-white flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              <p className="text-lg font-medium">${p.price}</p>
              <span className="text-sm underline mt-1">Ver detalles</span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Botón "Ver más" */}
      <div className="text-center mt-10">
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition disabled:opacity-50 flex items-center justify-center mx-auto"
          disabled={loading}
        >
          {loading ? (
            <PulseLoader color="#fff" size={8} margin={2} />
          ) : (
            "Ver más"
          )}
        </button>
      </div>

      {/* Modal de producto */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white text-black rounded-3xl p-8 max-w-lg w-full relative shadow-2xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <button
                onClick={() => {
                  setSelectedProduct(null);
                  setSelectedSize(null);
                }}
                className="absolute top-4 right-4 text-gray-600 hover:text-black text-xl"
              >
                ✕
              </button>
              <img
                src={selectedProduct.image_url}
                alt={selectedProduct.name}
                className="w-full h-72 object-cover rounded-2xl mb-4"
              />
              <h2 className="text-2xl font-bold mb-2 uppercase">
                {selectedProduct.name}
              </h2>
              <p className="text-gray-700 mb-4">{selectedProduct.description}</p>
              <p className="text-lg font-semibold mb-4">
                Precio: ${selectedProduct.price}
              </p>

              <div>
                <h3 className="font-semibold mb-2">Tallas disponibles:</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProduct.sizes?.map((s) => (
                    <button
                      key={s.size}
                      onClick={() => handleSizeClick(s.size)}
                      className={`px-4 py-2 border rounded-xl transition ${
                        selectedSize === s.size
                          ? "bg-black text-white"
                          : "bg-white text-black hover:bg-gray-100"
                      }`}
                    >
                      {s.size}
                    </button>
                  ))}
                </div>

                {selectedSize && (
                  <div className="mt-4 text-gray-700">
                    Stock disponible:{" "}
                    <span className="font-semibold">
                      {
                        selectedProduct.sizes?.find(
                          (s) => s.size === selectedSize
                        )?.stock
                      }{" "}
                      unidades
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-center">
                <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
                  Agregar al carrito
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
