import type { Customer } from "../types";
import { api } from "./api";
export const customersService = {
  list: async () => (await api.get<Customer[]>("/customers")).data,
  create: async (name: string) => {
    return (
      await api.post<Customer>("/customers", {
        name,
        email: `${name.toLowerCase().replaceAll(" ", ".")}@email.com`,
        orders: 0,
        total: 0,
        status: "Novo",
        phone: "Não informado",
        since: "Agosto de 2026",
      })
    ).data;
  },
  getById: async (id: number) => (await api.get<Customer>(`/customers/${id}`)).data,
};
