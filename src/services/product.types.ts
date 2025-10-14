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
  price: string;
  stock: number;
  category_id: number;
  image_url: string;
  created_at: string;
  updated_at: string;
  collection_id: number | null;
  category_name: string | null;
  collection_name: string | null;
  tags: Tag[];
  sizes?: SizeStock[]; // 👈 ahora es un array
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