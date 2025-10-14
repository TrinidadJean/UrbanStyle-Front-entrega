"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getMyProfile } from "./user";
import { useRouter } from "next/navigation";

export type User = {
  id: number;
  username: string;
  email: string;
  role: "user" | "admin" | "superadmin";
};

type UserContextType = {
  user: User | null;
  setUser: (u: User | null) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Inicializar desde localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken) setToken(savedToken);
    if (savedUser) setUser(JSON.parse(savedUser));

    setLoading(false);
  }, []);

  // Cargar perfil si hay token y usuario no está completo
  useEffect(() => {
    if (!token) return;
    if (user && user.username) return; // ya tenemos datos completos

    async function loadProfile() {
      try {
        const profile = await getMyProfile();
        const userData: User = {
          id: profile.id,
          username: profile.username,
          email: profile.email,
          role: profile.role,
        };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
      } catch (err) {
        console.warn("No se pudo cargar perfil:", err);
        logout();
      }
    }

    loadProfile();
  }, [token]);

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const setUserAndPersist = (u: User | null) => {
    setUser(u);
    if (u) {
      localStorage.setItem("user", JSON.stringify(u));
    } else {
      localStorage.removeItem("user");
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser: setUserAndPersist, logout }}>
      {!loading && children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser debe usarse dentro de UserProvider");
  return ctx;
};
