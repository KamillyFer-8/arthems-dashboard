export const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const formatDate = (value: string) =>
  new Intl.DateTimeFormat("pt-BR").format(new Date(value));
