import type { Coupon } from "../types";
import { api } from "./api";
export const couponsService = {
  list: async () => (await api.get<Coupon[]>("/coupons")).data,
  create: async (code: string) => {
    return (
      await api.post<Coupon>("/coupons", {
        code: code.toUpperCase(),
        benefit: "10% OFF",
        uses: 0,
        active: true,
        expiresAt: "Sem prazo",
      })
    ).data;
  },
  toggle: async (id: number, active: boolean) =>
    (await api.patch<Coupon>(`/coupons/${id}`, { active })).data,
  remove: async (id: number) => api.delete(`/coupons/${id}`),
};
