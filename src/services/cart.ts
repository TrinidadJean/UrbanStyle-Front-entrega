// src/services/cart.ts
import api from "./api";
import { CartItem, AddCartItemPayload, UpdateCartItemPayload, CartResponse } from "../types/cart.types";

// Obtener carrito del usuario
export const getCart = async (): Promise<CartItem[]> => {
  const res = await api.get<CartItem[]>("/api/cart");
  return res.data;
};

// Agregar item al carrito
export const addToCart = async (payload: AddCartItemPayload): Promise<CartResponse> => {
  const res = await api.post<CartResponse>("/api/cart/add", payload);
  return res.data;
};

// Actualizar cantidad de item
export const updateCartItem = async (payload: UpdateCartItemPayload): Promise<CartResponse> => {
  const res = await api.put<CartResponse>("/api/cart/update", payload);
  return res.data;
};

// Eliminar item del carrito por cart_item_id
// src/services/cart.ts
export const removeCartItem = async (cartItemId: number): Promise<CartResponse> => {
  const res = await api.delete<CartResponse>(`/api/cart/remove?cart_item_id=${cartItemId}`);
  return res.data;
};



// Vaciar carrito
export const clearCart = async (): Promise<CartResponse> => {
  const res = await api.delete<CartResponse>("/api/cart/clear");
  return res.data;
};

export const checkoutCart = async (): Promise<{
  message: string;
  order_id: number;
  total: number;
  client_secret: string;
  payment_intent_id: string;
}> => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No hay token disponible");

  const { data } = await api.post<{
    message: string;
    order_id: number;
    total: number;
    client_secret: string;
    payment_intent_id: string;
  }>(
    "/api/orders/checkout", // ruta correcta
    undefined, // ❌ importante: no enviar {}
    {
      headers: {
        Authorization: `Bearer ${token}`, // enviar token
      },
    }
  );

  return data;
};