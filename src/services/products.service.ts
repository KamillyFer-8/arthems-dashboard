import type { Product } from "../types";
import { api } from "./api";
import { products, replaceProducts } from "./mockData";
export const productsService = {
  list: async () => (await api.get<Product[]>("/products")).data,
  create: async (input: Omit<Product, "id">) => {
    const item = { ...input, id: Date.now() };
    replaceProducts([...products, item]);
    return item;
  },
  update: async (id: number, input: Partial<Product>) => {
    const updated = products.map((p) => (p.id === id ? { ...p, ...input } : p));
    replaceProducts(updated);
    return updated.find((p) => p.id === id)!;
  },
  remove: async (id: number) => {
    replaceProducts(products.filter((p) => p.id !== id));
  },
};
