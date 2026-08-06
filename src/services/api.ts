import axios, { type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import {
  coupons,
  customers,
  orders,
  products,
  replaceCoupons,
  replaceCustomers,
  replaceOrders,
  replaceProducts,
} from "./mockData";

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
    const resource = config.url?.split("/")[1] ?? "";
    const id = config.url?.split("/")[2];
    const payload = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
    const current = resolveData(config.url) as Array<{ id: string | number }>;
    let data: unknown = current;
    if (config.method === "post") {
      data = { ...payload, id: payload.id ?? Date.now() };
      updateResource(resource, [...current, data as { id: string | number }]);
    } else if (config.method === "put" || config.method === "patch") {
      const next = current.map((item) => (String(item.id) === id ? { ...item, ...payload } : item));
      updateResource(resource, next);
      data = next.find((item) => String(item.id) === id);
    } else if (config.method === "delete") {
      updateResource(
        resource,
        current.filter((item) => String(item.id) !== id),
      );
      data = null;
    } else if (id) data = current.find((item) => String(item.id) === id);
    return { data, status: 200, statusText: "OK", headers: {}, config };
  },
});

function updateResource(resource: string, value: unknown[]) {
  if (resource === "products") replaceProducts(value as typeof products);
  if (resource === "orders") replaceOrders(value as typeof orders);
  if (resource === "customers") replaceCustomers(value as typeof customers);
  if (resource === "coupons") replaceCoupons(value as typeof coupons);
}
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);
