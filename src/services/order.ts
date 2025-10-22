// src/services/order.ts
import api from "./api";

export interface OrderItem {
  product_id: number;
  product_name: string;
  quantity: number;
  item_price: number;
  size: string;
}

export interface Order {
  order_id: number;
  total: number;
  order_status: string;
  created_at: string;
  payment_status: string | null;
  payment_amount: number | null;
  items: OrderItem[];
}

export const getUserOrders = async (): Promise<Order[]> => {
  const res = await api.get<Order[]>("/api/orders/user");
  
  // Agrupamos los items por order_id
  const ordersMap = new Map<number, Order>();

  res.data.forEach((row: any) => {
    if (!ordersMap.has(row.order_id)) {
      ordersMap.set(row.order_id, {
        order_id: row.order_id,
        total: row.total,
        order_status: row.order_status,
        created_at: row.created_at,
        payment_status: row.payment_status,
        payment_amount: row.payment_amount,
        items: [],
      });
    }
    const order = ordersMap.get(row.order_id)!;
    order.items.push({
      product_id: row.product_id,
      product_name: row.product_name,
      quantity: row.quantity,
      item_price: row.item_price,
      size: row.size,
    });
  });

  return Array.from(ordersMap.values());
};
