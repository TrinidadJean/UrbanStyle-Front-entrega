import { MdPool } from "react-icons/md";
import api from "./api";
import { Product, Category, GetProductsFilters } from "./product.types";



export async function searchProductsBySize(size: string): Promise<Product[]> {
  const res = await api.get<Product[]>(`/api/products/search/size?size=${size}`);
  return res.data;
}


export async function getAllProducts(): Promise<Product[]> {
  const res = await api.get<Product[]>("/api/products");
  return res.data;
}

export async function getProductById(id: number): Promise<Product> {
  const res = await api.get<Product>(`/api/products/${id}`);
  return res.data;
}
export async function getProductsPaginated(page: number, limit = 12): Promise<Product[]> {
  const offset = (page - 1) * limit;
  const res = await api.get<Product[]>(`/api/products?limit=${limit}&offset=${offset}`);
  return res.data;
}

export async function getCategories(): Promise<Category[]> {
  const res = await api.get<Category[]>("/api/categories");
  return res.data;
}

// 🔍 Búsqueda avanzada de productos
export async function getProductsAdvancedFilters(filters: GetProductsFilters): Promise<Product[]> {
  const params = new URLSearchParams();

  if (filters.colors && filters.colors.length > 0) {
    params.append("colors", filters.colors.join(","));
  }
  if (filters.sizes && filters.sizes.length > 0) {
    params.append("sizes", filters.sizes.join(","));
  }
  if (filters.collectionId) {
    params.append("collectionId", filters.collectionId.toString());
  }
  if (filters.categoryId) {
    params.append("categoryId", filters.categoryId.toString());
  }

  const res = await api.get<Product[]>(`/api/products/search/advanced?${params.toString()}`);
  return res.data;
}
