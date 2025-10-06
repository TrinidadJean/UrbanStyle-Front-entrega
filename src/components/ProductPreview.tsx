"use client";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: number;
  image_url: string;
}

interface Props {
  title: string;
  products: Product[];
}

export default function ProductPreview({ title, products }: Props) {
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold mb-6">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded hover:shadow-lg transition">
            <img src={p.image_url} alt={p.name} className="w-full h-64 object-cover mb-2" />
            <h3 className="font-semibold">{p.name}</h3>
            <p className="font-bold">${p.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link href="/products" className="text-black font-semibold hover:underline">
          View All
        </Link>
      </div>
    </section>
  );
}
