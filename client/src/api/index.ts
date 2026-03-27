import type { Order, Product } from "../types";

const BASE = "/api";

async function req<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message ?? "Request failed");
  }
  return res.json() as Promise<T>;
}

// Products
export const getProducts = (category?: string) =>
  req<Product[]>(`/products${category && category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`);

export const getProduct = (id: number) => req<Product>(`/products/${id}`);

export const getCategories = () => req<string[]>("/categories");

export const createProduct = (data: Omit<Product, "id" | "created_at">) =>
  req<Product>("/products", { method: "POST", body: JSON.stringify(data) });

export const updateProduct = (id: number, data: Omit<Product, "id" | "created_at">) =>
  req<Product>(`/products/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const deleteProduct = (id: number) =>
  req<{ success: boolean }>(`/products/${id}`, { method: "DELETE" });

// Orders
export const placeOrder = (data: {
  customer_name: string;
  customer_email: string;
  customer_address: string;
  items: { product_id: number; product_name: string; product_price: number; quantity: number }[];
}) => req<Order>("/orders", { method: "POST", body: JSON.stringify(data) });

export const getOrders = () => req<Order[]>("/orders");
export const getOrder = (id: number) => req<Order>(`/orders/${id}`);
