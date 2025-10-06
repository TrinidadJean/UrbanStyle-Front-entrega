"use client";

import { useEffect, useState } from "react";
import { getMyProfile, UserProfile } from "@/services/user";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getMyProfile();
        setProfile(data);
      } catch (err: any) {
        setError(err.response?.data?.error || "No se pudo cargar el perfil");
      }
    }
    loadProfile();
  }, []);

  if (error)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-red-600 text-lg font-semibold">{error}</p>
      </div>
    );

  if (!profile)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-gray-700 text-lg">Cargando perfil...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Perfil de {profile.username}</h1>
        <div className="space-y-3">
          
          <p className="text-gray-700">
            <span className="font-semibold">Dirección:</span> {profile.address || "No registrada"}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Edad:</span> {profile.age || "No registrada"}
          </p>
          
        </div>
        <div className="mt-6 flex justify-center">
          <button className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
            Editar perfil
          </button>
        </div>
      </div>
    </div>
  );
}
