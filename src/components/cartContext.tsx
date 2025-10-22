// src/components/cartContext.tsx
"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { CartItem } from "@/types/cart.types";
import { useUser } from "@/services/UserContext";
import * as cartAPI from "@/services/cart";

type CartContextType = {
  items: CartItem[];
  totalPrice: number;
  fetchCart: () => Promise<void>;
  addToCart: (productId: number, size: string, quantity?: number) => Promise<void>;
  removeFromCart: (cartItemId: number) => Promise<void>;
  updateCartItem: (cartItemId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const { user } = useUser(); // Usamos el UserContext para saber si hay usuario logueado

  const fetchCart = async () => {
    if (!user) return; // No hacemos fetch si no hay usuario
    try {
      const cartItems = await cartAPI.getCart();
      setItems(cartItems);
    } catch (err) {
      console.error("Error al cargar el carrito:", err);
    }
  };

  // Solo cargar carrito cuando haya usuario
  useEffect(() => {
    fetchCart();
  }, [user]); // Dependencia: se ejecuta al loguearse o cambiar usuario

  const addToCart = async (productId: number, size: string, quantity = 1) => {
    if (!user) return;
    await cartAPI.addToCart({ product_id: productId, size, quantity });
    await fetchCart();
  };

  const removeFromCart = async (cartItemId: number) => {
    if (!user) return;
    await cartAPI.removeCartItem(cartItemId);
    await fetchCart();
  };

  const updateCartItem = async (cartItemId: number, quantity: number) => {
    if (!user) return;
    await cartAPI.updateCartItem({ cart_item_id: cartItemId, quantity });
    await fetchCart();
  };

  const clearCart = async () => {
    if (!user) return;
    await cartAPI.clearCart();
    setItems([]);
  };

  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, totalPrice, fetchCart, addToCart, removeFromCart, updateCartItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
