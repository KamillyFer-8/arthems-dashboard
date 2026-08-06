import type { Order } from "../types";
import { api } from "./api";
export const ordersService = {
  list: async () => (await api.get<Order[]>("/orders")).data,
  getById: async (id: string) =>
    (await api.get<Order[]>("/orders")).data.find((order) => order.id === id),
};
