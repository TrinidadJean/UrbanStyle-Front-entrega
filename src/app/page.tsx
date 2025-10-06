import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Banner from "@/components/Banner";
import ProductPreview from "@/components/ProductPreview";
import Bestseller from "@/components/Bestseller";
import ExploreByStyle from "@/components/ExploreByStyle";
import Testimonials from "@/components/Testimonials";
import NewsletterForm from "@/components/NewsletterForm";
import Footer from "@/components/Footer";
// Dummy products
const dummyProducts = [
  { id: 1, name: "Casaca Urbana", price: 1200_0, image_url: "https://images.pexels.com/photos/32506747/pexels-photo-32506747.jpeg?_gl=1*wl71vh*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3NjYyJGo0NCRsMCRoMA.." },
  { id: 2, name: "Polerón Street", price: 8_000, image_url: "https://images.pexels.com/photos/33524565/pexels-photo-33524565.jpeg?_gl=1*jvczv2*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3Njg1JGoyMSRsMCRoMA.." },
  { id: 3, name: "Short Deportivo", price: 5_000, image_url: "https://images.pexels.com/photos/29417149/pexels-photo-29417149.jpeg?_gl=1*zc0azr*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3NzA5JGo1OSRsMCRoMA.." },
  { id: 4, name: "Gorra Negra", price: 25_000, image_url: "https://images.pexels.com/photos/28871554/pexels-photo-28871554.jpeg?_gl=1*9dbcg4*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3NzQ2JGoyMiRsMCRoMA.." },
];

// Dummy bestsellers
const dummyBestsellers = [
  { id: 5, name: "Polerón Vintage", price: 60_990, discount: 20, image_url: "https://images.pexels.com/photos/8718385/pexels-photo-8718385.jpeg?_gl=1*dl7hv6*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3ODMwJGo1NyRsMCRoMA.." },
  { id: 6, name: "Casaca Denim", price: 1550_0, image_url: "https://images.pexels.com/photos/7957441/pexels-photo-7957441.jpeg?_gl=1*13qcowz*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3ODQzJGo0NCRsMCRoMA.." },
  { id: 7, name: "Short Casual", price: 60_000, discount: 20, image_url: "https://images.pexels.com/photos/7026777/pexels-photo-7026777.jpeg?_gl=1*1puc6op*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3ODgzJGo0JGwwJGgw" },
  { id: 8, name: "Accesorio Street", price: 30_000, image_url: "https://images.pexels.com/photos/4750192/pexels-photo-4750192.jpeg?_gl=1*mrjj5l*_ga*MzE3OTgxOTU5LjE3NDY5MDcyNDQ.*_ga_8JE65Q40S6*czE3NTk0Njc2NDYkbzIyJGcxJHQxNzU5NDY3OTE5JGo0NCRsMCRoMA.." },
];
export default function HomePage() {
  return (
    <div className="bg-white text-black font-sans">
      <Hero />
      <Banner />
      <ProductPreview title="New Collection" products={dummyProducts} />
      <Bestseller products={dummyBestsellers} />
      <ExploreByStyle />
      <Testimonials />
      <NewsletterForm />
      <Footer />
    </div>
  );
}
