"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { resetPassword } from "@/services/user";

export default function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await resetPassword(token, password);
      setMessage("✅ Contraseña actualizada. Redirigiendo a login...");
      setTimeout(() => router.push("/login"), 2000);
    } catch (err) {
      setMessage("❌ Error al restablecer contraseña.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/34121927/pexels-photo-34121927.jpeg?_gl=1*15tbrk1*_ga*MjEzODE5MTg3OS4xNzU5NDY2NDE4*_ga_8JE65Q40S6*czE3NTk0NjY0MTgkbzEkZzEkdDE3NTk0NjY0MjckajUxJGwwJGgw')",
      }}
    >
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl bg-white/90 backdrop-blur">
        <h1 className="text-2xl font-extrabold text-center text-black mb-6">
          Restablecer Contraseña
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="Nueva contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-black text-white font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            Guardar nueva contraseña
          </button>
        </form>

        {message && (
          <p
            className={`mt-6 text-center font-medium ${
              message.startsWith("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        <p className="mt-8 text-center text-sm text-gray-500">
          ¿Ya tienes tu cuenta lista?{" "}
          <a href="/login" className="font-semibold text-black hover:underline">
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
}
