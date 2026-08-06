import type { Customer } from "../types";
import { api } from "./api";
import { customers, replaceCustomers } from "./mockData";
export const customersService = {
  list: async () => (await api.get<Customer[]>("/customers")).data,
  create: async (name: string) => {
    const item: Customer = {
      id: Date.now(),
      name,
      email: `${name.toLowerCase().replaceAll(" ", ".")}@email.com`,
      orders: 0,
      total: 0,
      status: "Novo",
    };
    replaceCustomers([...customers, item]);
    return item;
  },
};
