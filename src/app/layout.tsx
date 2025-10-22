import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { UserProvider } from "../services/UserContext";
import { CartProvider } from "@/components/cartContext";
import { OrderProvider } from "@/components/orderContext"; // ✅ Importar el nuevo provider
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Urban Style Shop",
  description:
    "Moda urbana con actitud. Ropa para quienes marcan tendencia, no la siguen.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* 🧠 Contextos globales */}
        <UserProvider>
          <CartProvider>
            <OrderProvider>
              <Navbar />
              {children}
            </OrderProvider>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}
