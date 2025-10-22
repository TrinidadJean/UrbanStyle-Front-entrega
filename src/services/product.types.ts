// src/services/product.types.ts

export interface Tag {
  id: number;
  name: string;
  type: "color" | "season" | "style" | "material";
}

export interface SizeStock {
  size: string;
  stock: number;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category_id: number;
  image_url: string;
  created_at: string;
  updated_at: string;
  collection_id: number | null;
  category_name: string | null;
  collection_name: string | null;
  tags: Tag[];
  sizes?: SizeStock[];
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface GetProductsFilters {
  colors?: string[]; // ["AZUL","NEGRO"]
  sizes?: string[];  // ["S","M"]
  collectionId?: number;
  categoryId?: number;
}

// Este CartItem refleja lo que devuelve tu backend en /cart
export interface CartItem {
  id: number;           // id interno del carrito
  product_id: number;   // id del producto
  name: string;         // nombre del producto (para mostrar)
  size: string;         // talla seleccionada
  price: number;        // precio unitario
  quantity: number;     // cantidad en el carrito
  image_url: string;    // imagen del producto
  product?: Product;    // opcional, toda la info del producto si quieres
}

// Payload para agregar al carrito
export interface AddCartItemPayload {
  product_id: number;
  size: string;
  quantity: number;
}

// Payload para actualizar cantidad
export interface UpdateCartItemPayload {
  id: number;           // id del item en carrito
  quantity: number;
}

export interface CartResponse {
  message: string;
  items: CartItem[];
  total: number;
}

export interface CreatePaymentResponse {
  message: string;
  clientSecret: string;
  orderId: number;
  total: number;
}
