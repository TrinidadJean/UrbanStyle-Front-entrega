"use client";

import { useState } from "react";
import { loginUser, loginWithGoogle } from "@/services/user";
import { useUser } from "@/services/UserContext";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { PulseLoader } from "react-spinners";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = await loginUser({ email, password });

      // Validar rol permitido
      const allowedRoles = ["user", "admin", "superadmin"] as const;
      if (!allowedRoles.includes(data.role as any)) {
        throw new Error("Role inválido del backend");
      }

      // Guardar token y usuario en localStorage
      localStorage.setItem("token", data.token);
      const userData = {
        id: data.id,
        username: data.username,
        email: data.email,
        role: data.role as "user" | "admin" | "superadmin",
      };
      localStorage.setItem("user", JSON.stringify(userData));

      // Actualizar contexto
      setUser(userData);

      // Redirigir a home
      router.push("/");
    } catch (err: any) {
      console.error(err);
      setError(
        err?.response?.data?.error ||
          err?.response?.data?.message ||
          "Error en login, revisa tus credenciales"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle(); // Debe retornar token y user
      const savedToken = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");
      if (savedToken && savedUser) {
        setUser(JSON.parse(savedUser));
        router.push("/");
      }
    } catch (err) {
      console.error(err);
      setError("Error iniciando sesión con Google");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Iniciar Sesión</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-red-600">{error}</div>}
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-black"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-black"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white rounded py-2 hover:bg-gray-900 transition flex justify-center items-center"
          >
            {loading ? (
              <>
                <PulseLoader color="#fff" size={8} margin={2} />
                <span className="ml-2">Ingresando...</span>
              </>
            ) : (
              "Ingresar"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          ¿No tienes cuenta?{" "}
          <a
            href="/register"
            className="text-black font-semibold hover:underline"
          >
            Regístrate
          </a>
        </p>

        <p className="text-sm text-center text-gray-600 mt-2">
          <a
            href="/forgot-password"
            className="text-black font-semibold hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </a>
        </p>

        <br />

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 border border-black text-black py-2 px-4 rounded-md transition-all duration-300 hover:bg-black hover:text-white"
        >
          <FcGoogle className="w-5 h-5" />
          <span className="text-sm font-medium">Iniciar sesión con Google</span>
        </button>
      </div>
    </div>
  );
}
