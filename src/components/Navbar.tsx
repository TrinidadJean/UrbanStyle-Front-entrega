"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  FaShoppingCart,
  FaUser,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaWhatsapp,
  FaBars,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";
import { useUser } from "../services/UserContext";
import { useRouter } from "next/navigation";
import { getCategories } from "../services/product";
import { Category } from "../services/product.types";
import { useCart } from "../components/cartContext"; // ✅ Importamos el contexto del carrito

export default function Navbar() {
  const [shopOpen, setShopOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { user, logout } = useUser();
  const { items } = useCart(); // ✅ Obtenemos el carrito del contexto
  const router = useRouter();

  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  // Cargar categorías del backend
  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error cargando categorías:", err));
  }, []);

  const handleLogout = () => {
    logout();
    setUserOpen(false);
    router.push("/");
  };

  if (!isClient) return null;

  // ✅ Contador total del carrito
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* 🔹 TOPBAR SUPERIOR */}
      <div className="bg-gray-900 text-gray-100 text-sm py-2 px-6 sm:px-10 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Link href="/" className="hover:text-white transition">
            Inicio
          </Link>
          <Link href="/products" className="hover:text-white transition">
            Shop
          </Link>
          <Link href="/contact" className="hover:text-white transition">
            Contacto
          </Link>
        </div>

        {/* Redes sociales */}
        <div className="flex items-center space-x-3 text-lg">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition">
            <FaInstagram />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">
            <FaFacebook />
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition">
            <FaTiktok />
          </a>
          <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition">
            <FaWhatsapp />
          </a>
        </div>
      </div>

      {/* 🔹 NAVBAR PRINCIPAL */}
      <nav className="sticky top-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
        <div className="flex justify-between items-center px-6 sm:px-10 py-4 max-w-7xl mx-auto relative">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-2xl text-gray-700 hover:text-black transition"
          >
            <FaBars />
          </button>

          <div className="absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold tracking-wide uppercase text-gray-900">
            <Link href="/">UrbanStyle</Link>
          </div>

          <div className="flex items-center gap-4 ml-auto relative">
            {/* Buscador */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchTerm.trim()) {
                  router.push(`/search?query=${encodeURIComponent(searchTerm)}`);
                  setSearchTerm("");
                }
              }}
              className="hidden sm:flex"
            >
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-black transition"
              />
            </form>

            {/* 🔹 Ícono del carrito con contador */}
            <div
              className="relative cursor-pointer"
              onClick={() => router.push("/cart")}
            >
              <FaShoppingCart className="text-xl text-gray-700 hover:text-black transition" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>

            {/* 🔹 Usuario */}
            <div className="relative">
              <button
                onClick={() =>
                  user ? setUserOpen(!userOpen) : router.push("/login")
                }
                className="flex items-center gap-2 text-gray-700 hover:text-black transition"
              >
                <FaUser className="text-xl" />
                {user && <span className="hidden sm:inline">{user.username}</span>}
              </button>

              {userOpen && user && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 shadow-xl rounded-xl p-3 flex flex-col gap-2 z-50">
                  <Link
                    href="/profile"
                    className="hover:bg-gray-100 px-3 py-1.5 rounded-lg transition text-sm"
                    onClick={() => setUserOpen(false)}
                  >
                    Mi perfil
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left hover:bg-gray-100 px-3 py-1.5 rounded-lg transition text-sm text-red-600 font-semibold"
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed inset-y-0 left-0 w-72 bg-white z-50 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        transition-transform duration-300 ease-in-out`}
      >
        <div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-2xl mb-6 text-gray-700 hover:text-black transition"
          >
            <FaTimes />
          </button>

          <ul className="space-y-5 text-gray-800 font-medium">
            <li>
              <button
                onClick={() => setShopOpen(!shopOpen)}
                className="flex justify-between w-full items-center font-semibold"
              >
                Shop{" "}
                <FaChevronDown
                  className={`transition-transform ${
                    shopOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {shopOpen && (
                <ul className="ml-4 mt-2 space-y-2 text-gray-600">
                  {categories.length > 0 ? (
                    categories.map((cat) => (
                      <li key={cat.id}>
                        <Link href="#" className="hover:text-black transition">
                          {cat.name}
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="text-gray-400 text-sm italic">
                      Cargando categorías...
                    </li>
                  )}
                </ul>
              )}
            </li>

            <li>
              <button
                onClick={() => setCollectionsOpen(!collectionsOpen)}
                className="flex justify-between w-full items-center font-semibold"
              >
                Colecciones{" "}
                <FaChevronDown
                  className={`transition-transform ${
                    collectionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {collectionsOpen && (
                <ul className="ml-4 mt-2 space-y-2 text-gray-600">
                  <li>
                    <Link href="/collection/culture-wash">Culture Wash</Link>
                  </li>
                  <li>
                    <Link href="/collection/find-mine">Find Mine</Link>
                  </li>
                  <li>
                    <Link href="/collection/cambiando-el-juego">
                      Cambiando el juego
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link href="/category/basicos" className="font-semibold hover:text-black">
                Básicos
              </Link>
            </li>

            {!user ? (
              <li>
                <button
                  onClick={() => router.push("/login")}
                  className="font-semibold text-left w-full hover:text-black"
                >
                  Ingresar
                </button>
              </li>
            ) : (
              <li>
                <button
                  onClick={handleLogout}
                  className="font-semibold text-left w-full text-red-600 hover:text-red-800"
                >
                  Cerrar sesión
                </button>
              </li>
            )}
          </ul>
        </div>

        <div className="flex gap-6 text-2xl justify-center mt-6 text-gray-700">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer"><FaTiktok /></a>
          <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
        </div>
      </div>
    </>
  );
}
