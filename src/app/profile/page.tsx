"use client";

import { useEffect, useState } from "react";
import { getMyProfile, updateMyProfile, UserProfile } from "@/services/user";
import { useUser } from "@/services/UserContext";

export default function ProfilePage() {
  const { user, setUser } = useUser();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<{ username: string; address?: string; age?: number }>({
    username: "",
    address: "",
    age: undefined,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getMyProfile();
        setProfile(data);
        setFormData({ username: data.username, address: data.address || "", age: data.age || undefined });
      } catch (err: any) {
        setError(err.response?.data?.error || "No se pudo cargar el perfil");
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setError(null);
    setSuccess(null);
    try {
      // Validación básica
      if (!formData.username.trim()) {
        setError("El username no puede estar vacío");
        return;
      }

      const updatedProfile = await updateMyProfile(formData);
      setProfile(updatedProfile);
      setUser({ ...user!, username: updatedProfile.username, email: updatedProfile.email, role: updatedProfile.role });
      setSuccess("Perfil actualizado correctamente");
      setEditMode(false);
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al actualizar el perfil");
    }
  };

  if (loading) return <p className="text-center mt-10">Cargando perfil...</p>;
  if (error)
    return <p className="text-center mt-10 text-red-600 font-semibold">{error}</p>;

  if (!profile) return <p className="text-center mt-10">Perfil no encontrado</p>;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Perfil de {profile.username}</h1>
        {success && <p className="text-green-600 mb-2">{success}</p>}
        {error && <p className="text-red-600 mb-2">{error}</p>}

        <div className="space-y-3">
          <div>
            <label className="font-semibold text-gray-700">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              disabled={!editMode}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Dirección</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              disabled={!editMode}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Edad</label>
            <input
              type="number"
              name="age"
              value={formData.age || ""}
              disabled={!editMode}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          {editMode ? (
            <>
              <button
                onClick={handleSave}
                className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                Guardar
              </button>
              <button
                onClick={() => { setEditMode(false); setFormData({ username: profile.username, address: profile.address || "", age: profile.age || undefined }); }}
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
              >
                Cancelar
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Editar perfil
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
