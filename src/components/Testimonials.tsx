"use client";
import { useEffect, useState } from "react";

interface Testimonial {
  id: number;
  name: string;
  rating: number; // 1 a 5
  comment: string;
}

interface Props {
  testimonials?: Testimonial[];
}

const dummyTestimonials: Testimonial[] = [
  { id: 1, name: "John Doe", rating: 5, comment: "Great quality and fast delivery!" },
  { id: 2, name: "Jane Smith", rating: 4, comment: "Very stylish clothes, love it!" },
  { id: 3, name: "Mike Johnson", rating: 5, comment: "Excellent customer service!" },
];

export default function Testimonials({ testimonials = dummyTestimonials }: Props) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const t = testimonials[current];

  return (
    <section className="py-12 px-6 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Nuestros felices clientes</h2>
      <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
        <div className="mb-2">
          {Array.from({ length: t.rating }).map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>
        <p className="italic mb-2">"{t.comment}"</p>
        <p className="font-semibold">{t.name}</p>
      </div>
    </section>
  );
}
