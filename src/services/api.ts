import axios, { type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import { coupons, customers, orders, products } from "./mockData";

const resolveData = (url = "") =>
  url.startsWith("/products")
    ? products
    : url.startsWith("/orders")
      ? orders
      : url.startsWith("/customers")
        ? customers
        : url.startsWith("/coupons")
          ? coupons
          : [];
export const api = axios.create({
  baseURL: "/api",
  timeout: 3000,
  adapter: async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
    await new Promise((resolve) => setTimeout(resolve, 120));
    return { data: resolveData(config.url), status: 200, statusText: "OK", headers: {}, config };
  },
});
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);
