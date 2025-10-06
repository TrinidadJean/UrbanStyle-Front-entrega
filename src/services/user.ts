import api from "./api";
import supabase from "./supabaseClient";

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: number;
  token: string;
  username: string;
  email: string;
  role: string;
}

// login
export const loginUser = async (data: LoginData): Promise<LoginResponse> => {
  const res = await api.post<LoginResponse>("/api/users/auth/login", data);
  return res.data;
};
export type RegisterData = {
  username: string;
  email: string;
  password: string;
};
export async function registerUser(data: RegisterData) {
  const res = await api.post("/api/users/auth/register", data);
  return res.data;
}
// get profile
export type UserProfile = {
  id: number;
  username: string;
  email: string;
  address?: string;
  age?: number;
  role: "user" | "admin" | "superadmin";
};

export async function getMyProfile(): Promise<UserProfile> {
  const token = localStorage.getItem("token");
  const res = await api.get<UserProfile>("/api/users/profile", {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}

export async function updateMyProfile(data: Partial<UserProfile>): Promise<UserProfile> {
  const res = await api.put<UserProfile>("/api/users/profile", data);
  return res.data;
}

// solicitar reset password
export async function requestPasswordReset(email: string) {
  const res = await api.post("/api/forgot-password", { email });
  return res.data;
}

// resetear contraseña con token
export async function resetPassword(token: string, newPassword: string) {
  const res = await api.post(`/api/reset-password/${token}`, { newPassword });
  return res.data;
}
export interface LoginWithGoogleResponse {
  token: string;
  username: string;
  email: string;
  role: "user" | "admin" | "superadmin";
  id: number;
}
export async function loginWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/google/callback`
    }
  });

  if (error) throw error;

  // En v2 no retorna sesión, retorna url de redirección
  window.location.href = data.url!;
}
export type ConfirmResponse = {
  message: string;
};
// Confirmar cuenta de usuario
export async function confirmUser(token: string): Promise<ConfirmResponse> {
  const res = await api.get<ConfirmResponse>(`/api/users/auth/confirm/${token}`);
  return res.data;
}