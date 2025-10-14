"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { searchProductsBySize } from "../../services/product";
import { Product } from "../../services/product.types";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const size = searchParams.get("size") || "";
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!size) return;

    searchProductsBySize(size)
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, [size]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Resultados para "{size}"</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => {
          // Buscar el stock de la talla específica
          const selectedSize = p.sizes?.find((s) => s.size === size);
          const stock = selectedSize ? selectedSize.stock : 0;

          return (
            <div key={p.id} className="border p-4 rounded shadow-md">
              <img
                src={p.image_url}
                alt={p.name}
                className="w-full h-48 object-cover mb-2 rounded"
              />
              <h2 className="font-bold text-lg">{p.name}</h2>
              <p>{p.description}</p>
              <p className="font-semibold">Stock talla {size}: {stock}</p>
              <p className="text-gray-500">Categoría: {p.category_name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
