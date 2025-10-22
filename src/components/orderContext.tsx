"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Order } from "@/types/order.types";
import * as orderAPI from "@/services/order";
import { useUser } from "@/services/UserContext"; // ✅ importar user

type OrderContextType = {
  orders: Order[];
  fetchOrders: () => Promise<void>;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user } = useUser(); // ✅ obtener user

  const fetchOrders = async () => {
    if (!user) return; // ✅ salir si no hay usuario logueado
    try {
      const data = await orderAPI.getUserOrders();
      setOrders(data);
    } catch (err) {
      console.error("Error cargando órdenes:", err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders(); // ✅ solo se ejecuta si hay user
    }
  }, [user]); // 🔑 dependemos del user

  return (
    <OrderContext.Provider value={{ orders, fetchOrders }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders debe usarse dentro de OrderProvider");
  return context;
};
