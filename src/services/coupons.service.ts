import type { Coupon } from "../types";
import { api } from "./api";
import { coupons, replaceCoupons } from "./mockData";
export const couponsService = {
  list: async () => (await api.get<Coupon[]>("/coupons")).data,
  create: async (code: string) => {
    const item: Coupon = {
      id: Date.now(),
      code: code.toUpperCase(),
      benefit: "10% OFF",
      uses: 0,
      active: true,
      expiresAt: "Sem prazo",
    };
    replaceCoupons([...coupons, item]);
    return item;
  },
  toggle: async (id: number) =>
    replaceCoupons(coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c))),
  remove: async (id: number) => replaceCoupons(coupons.filter((c) => c.id !== id)),
};
