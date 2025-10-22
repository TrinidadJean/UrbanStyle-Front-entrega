// src/types/cart.types.ts

export interface CartItem {
  id: number;
  product_id: number;
  name: string;
  size: string;
  price: number;
  quantity: number;
  image_url: string;
}

export interface AddCartItemPayload {
  product_id: number;
  quantity: number;
  size: string;
}

export interface UpdateCartItemPayload {
  cart_item_id: number;
  quantity: number;
}

export interface CartResponse {
  message: string;
}

