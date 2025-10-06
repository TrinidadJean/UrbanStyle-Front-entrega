"use client";
import { useEffect, useState } from "react";

const words = ["Casacas", "Polerones", "Shorts"];

export default function Banner() {
  // Inicializamos cada slot con un índice diferente
  const [indexes, setIndexes] = useState([0, 1, 2]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndexes((prev) => prev.map((i) => (i + 1) % words.length));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex justify-center bg-black text-white font-bold text-2xl py-6">
      <div className="flex justify-center gap-20 flex-wrap">
        {indexes.map((index, i) => (
          <div
            key={i}
            className="text-center transition-all duration-500 min-w-[120px]"
          >
            {words[index]}
          </div>
        ))}
      </div>
    </div>
  );
}
