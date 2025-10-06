"use client";
import Link from "next/link";

const styles = [
  { name: "Casual", img: "https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?_gl=1*la0eii*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY4NDQwJGo0OCRsMCRoMA..", link: "/category/casual" },
  { name: "Formal", img: "https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?_gl=1*18jo6di*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY4NTQxJGo3JGwwJGgw", link: "/category/formal" },
  { name: "Party", img: "http://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?_gl=1*2qppjt*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY4NTY4JGo0OSRsMCRoMA..", link: "/category/party" },
  { name: "Gym", img: "https://images.pexels.com/photos/791763/pexels-photo-791763.jpeg?_gl=1*13yi1x1*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY4NjQwJGo0NiRsMCRoMA..", link: "/category/gym" },
];

export default function ExploreByStyle() {
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold mb-6">Explorar por estilo</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {styles.map((s) => (
          <Link key={s.name} href={s.link} className="relative group rounded overflow-hidden">
            <img src={s.img} alt={s.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity">
              {s.name}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
