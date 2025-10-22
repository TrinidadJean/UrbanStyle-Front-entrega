// src/types/order.types.ts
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
