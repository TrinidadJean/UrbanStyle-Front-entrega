"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { useUser } from "../services/UserContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [shopOpen, setShopOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const { user, setUser, logout } = useUser();
  const router = useRouter();

  // Detectar que estamos en cliente
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogout = () => {
    logout();
    setUserOpen(false);
    router.push("/");
  };

  if (!isClient) return null; // No renderizamos hasta que estemos en cliente

  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-sm sticky top-0 bg-white z-50">
      <div className="text-2xl font-bold">
        <Link href="/">UrbanStyle</Link>
      </div>

      <ul className="flex items-center space-x-6">
        <li className="relative">
          <button onClick={() => setShopOpen(!shopOpen)}>Shop</button>
          {shopOpen && (
            <ul className="absolute top-full left-0 bg-white shadow-md p-2 space-y-2">
              <li><Link href="/category/casual">Casual</Link></li>
              <li><Link href="/category/formal">Formal</Link></li>
              <li><Link href="/category/party">Party</Link></li>
              <li><Link href="/category/gym">Gym</Link></li>
            </ul>
          )}
        </li>
        <li><Link href="/on-sale">On Sale</Link></li>
        <li><Link href="/new-collection">New Collection</Link></li>
        <li><Link href="/contact">Contacto</Link></li>
      </ul>

      <div className="flex items-center space-x-4 relative">
        <input type="text" placeholder="Buscar..." className="border border-gray-300 rounded px-2 py-1" />
        <FaShoppingCart className="text-xl cursor-pointer" />

        <div className="relative">
          <button
            onClick={() => {
              if (!user) return router.push("/login");
              setUserOpen((s) => !s);
            }}
            className="flex items-center gap-2"
          >
            <FaUser className="text-xl" />
            {user && <span className="hidden sm:inline">{user.username}</span>}
          </button>

          {userOpen && user && (
            <div className="absolute right-0 mt-2 w-44 bg-white border shadow-md p-2 flex flex-col gap-2">
              <Link href="/profile" className="hover:underline">Mi perfil</Link>
              <button onClick={handleLogout} className="text-left">Cerrar sesión</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
