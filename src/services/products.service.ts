import type { Product } from "../types";
import { api } from "./api";
export const productsService = {
  list: async () => (await api.get<Product[]>("/products")).data,
  create: async (input: Omit<Product, "id">) => {
    return (await api.post<Product>("/products", input)).data;
  },
  update: async (id: number, input: Partial<Product>) => {
    return (await api.put<Product>(`/products/${id}`, input)).data;
  },
  remove: async (id: number) => {
    await api.delete(`/products/${id}`);
  },
};
