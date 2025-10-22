// src/app/order-confirmation/page.tsx
"use client";

import { useOrders } from "@/components/orderContext";
import { useEffect } from "react";

export default function OrderConfirmationPage() {
  const { orders, fetchOrders } = useOrders();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (orders.length === 0)
    return <p className="text-center mt-10">No tienes órdenes recientes.</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      <h1 className="text-2xl font-bold mb-6">Tus órdenes</h1>

      {orders.map((order) => (
        <div key={order.order_id} className="border rounded-lg p-6 bg-white shadow space-y-4">
          <div className="flex justify-between">
            <p className="font-semibold">Orden #{order.order_id}</p>
            <p className="text-gray-500">{new Date(order.created_at).toLocaleString()}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {order.items.map((item) => (
            <div
              key={`${order.order_id}-${item.product_id}-${item.size}`} // ✅ clave única
              className="flex items-center gap-4 border-b pb-2"
            >
              <div className="flex-1">
                <p className="font-semibold">{item.product_name}</p>
                <p className="text-sm text-gray-600">Talla: {item.size}</p>
                <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
              </div>
              <p className="font-semibold">${item.item_price * item.quantity}</p>
            </div>
          ))} 
          </div>
          <div className="flex justify-between font-bold text-lg mt-4">
            <p>Total: ${order.total}</p>
            <p>Estado: {order.order_status}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
