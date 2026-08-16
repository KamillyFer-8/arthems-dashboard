export type Status =
  | "Ativo"
  | "Rascunho"
  | "Baixo"
  | "Esgotado"
  | "Pago"
  | "Enviado"
  | "Processando"
  | "Cancelado"
  | "Expirado";
export type ShirtSize = "PP" | "P" | "M" | "G" | "GG" | "G1" | "G2";
export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: Status;
  imageFront: string;
  imageBack: string;
  color: string;
  sizes: ShirtSize[];
  stockBySize: Record<ShirtSize, number>;
}
export interface Order {
  id: string;
  customer: string;
  product: string;
  total: number;
  status: Status;
  date: string;
  payment: string;
  address: string;
  items: number;
  size: ShirtSize;
}
export interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  total: number;
  status: "VIP" | "Recorrente" | "Ativo" | "Novo";
  phone: string;
  since: string;
}
export interface Coupon {
  id: number;
  code: string;
  benefit: string;
  uses: number;
  active: boolean;
  expiresAt: string;
}
export interface User {
  name: string;
  email: string;
  role: string;
  initials: string;
}
export interface DashboardPreferences {
  compactMode: boolean;
  emailReports: boolean;
  defaultPeriod: "7" | "30" | "90";
}
