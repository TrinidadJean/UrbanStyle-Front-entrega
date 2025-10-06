"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../../../../services/UserContext";
import { supabase } from "../../../../services/supabaseClient";

export default function GoogleCallbackPage() {
  const router = useRouter();
  const { setUser } = useUser();

  useEffect(() => {
    async function handleLogin() {
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.replace("#", ""));
      const access_token = params.get("access_token");

      if (!access_token) return;

      try {
        // Llamada al backend
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/google/callback`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ access_token }),
        });
        const data = await res.json();

        if (data.error) throw new Error(data.error);
        localStorage.setItem("token", data.token);

        // Guardar en contexto global
        setUser({
          id: data.id,
          username: data.username,
          email: data.email,
          role: data.role,
        });

        // Redirigir al home o dashboard
        router.push("/");
      } catch (err) {
        console.error("Error login Google:", err);
      }
    }

    handleLogin();
  }, []);

  return <div>Verificando usuario...</div>;
}
