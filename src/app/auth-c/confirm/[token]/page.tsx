"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { confirmUser, ConfirmResponse } from "@/services/user";

export default function ConfirmPage() {
  const { token } = useParams();
  const router = useRouter();

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    async function verify() {
      try {
        const res: ConfirmResponse = await confirmUser(token as string);
        setMessage(res.message || "Tu cuenta ha sido confirmada correctamente.");
        setStatus("success");

        // ✅ Redirigir automáticamente al login después de 3 segundos
        setTimeout(() => router.push("/login"), 3000);
      } catch (err: any) {
        console.error(err);
        setMessage(err.response?.data?.error || "El enlace no es válido o ha expirado.");
        setStatus("error");
      }
    }

    if (token) verify();
  }, [token, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      {status === "loading" && (
        <div className="text-gray-500 text-lg animate-pulse">
          Verificando enlace...
        </div>
      )}

      {status === "success" && (
        <div className="bg-green-100 text-green-800 px-6 py-4 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-2">✅ Confirmación exitosa</h2>
          <p>{message}</p>
          <p className="text-sm text-gray-600 mt-2">
            Serás redirigido al login en unos segundos...
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="bg-red-100 text-red-800 px-6 py-4 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-2">❌ Error de confirmación</h2>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}   