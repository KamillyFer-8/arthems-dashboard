import type { GridColDef } from "@mui/x-data-grid";
import { ClipboardList, Package, ShoppingBag, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge, ChartCard, Loading, StatCard, Table } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { ordersService } from "../../services/orders.service";
import { productsService } from "../../services/products.service";
import type { Order, Product } from "../../types";
import styles from "./DashboardPage.module.css";

const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago"];
const weekDays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const chartTooltip = {
  background: "rgba(16, 8, 11, 0.92)",
  border: "1px solid rgba(209, 23, 41, 0.38)",
  borderRadius: "12px",
  boxShadow: "0 16px 40px rgba(0, 0, 0, 0.38)",
  color: "#ffefd7",
};
const axis = { fill: "#8f8784", fontSize: 11 };
const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const getOrderDate = (date: string) => {
  const demoToday = new Date(2026, 7, 6);
  if (date.startsWith("Hoje")) return demoToday;
  if (date.startsWith("Ontem")) return new Date(2026, 7, 5);
  const match = date.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  return match ? new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1])) : demoToday;
};

function buildDashboardData(orders: Order[], products: Product[]) {
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const unitsSold = orders.reduce((sum, order) => sum + order.items, 0);
  const monthly = monthNames
    .map((name, month) => ({
      name,
      value: orders
        .filter((order) => getOrderDate(order.date).getMonth() === month)
        .reduce((sum, order) => sum + order.total, 0),
    }))
    .filter((item) => item.value > 0);
  const period = weekDays.map((name, index) => ({
    name,
    value: orders.filter((order) => {
      const day = getOrderDate(order.date).getDay();
      return (day + 6) % 7 === index && getOrderDate(order.date).getMonth() === 7;
    }).length,
  }));
  const salesByProduct = orders.reduce<Record<string, number>>((result, order) => {
    result[order.product] = (result[order.product] ?? 0) + order.items;
    return result;
  }, {});
  const best = Object.entries(salesByProduct)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 4)
    .map(([name, value]) => ({ name: name.replace("Camiseta ", ""), value }));
  const stock = [
    {
      name: "Disponível",
      value: products
        .filter((product) => product.stock >= 8)
        .reduce((sum, product) => sum + product.stock, 0),
    },
    {
      name: "Baixo",
      value: products
        .filter((product) => product.stock > 0 && product.stock < 8)
        .reduce((sum, product) => sum + product.stock, 0),
    },
    { name: "Esgotado", value: products.filter((product) => product.stock === 0).length },
  ];
  const revenueByCategory = products.reduce<Record<string, number>>((result, product) => {
    const productRevenue = orders
      .filter((order) => order.product === product.name)
      .reduce((sum, order) => sum + order.total, 0);
    result[product.category] = (result[product.category] ?? 0) + productRevenue;
    return result;
  }, {});
  const categories = Object.entries(revenueByCategory)
    .filter(([, value]) => value > 0)
    .map(([name, value]) => ({ name, value }));
  return { revenue, unitsSold, monthly, period, best, stock, categories };
}

const loadDashboard = async () => {
  const [orders, products] = await Promise.all([ordersService.list(), productsService.list()]);
  return { orders, products, charts: buildDashboardData(orders, products) };
};

const tone = (status: string) =>
  status === "Pago"
    ? "good"
    : status === "Cancelado"
      ? "bad"
      : status === "Processando"
        ? "warn"
        : "neutral";
const columns: GridColDef<Order>[] = [
  { field: "id", headerName: "PEDIDO", flex: 1 },
  { field: "customer", headerName: "CLIENTE", flex: 1.4 },
  { field: "product", headerName: "PRODUTO", flex: 1.3 },
  { field: "total", headerName: "TOTAL", flex: 1, valueFormatter: (value) => money(Number(value)) },
  {
    field: "status",
    headerName: "STATUS",
    flex: 1,
    renderCell: ({ value }) => <Badge tone={tone(value)}>{value}</Badge>,
  },
];

export function DashboardPage() {
  const { data, loading } = useAsync(loadDashboard);
  const orders = data?.orders ?? [];
  const charts = data?.charts;
  const orderCount = orders.length;
  const ticket = orderCount ? (charts?.revenue ?? 0) / orderCount : 0;
  const stockTotal = charts?.stock.reduce((sum, item) => sum + item.value, 0) ?? 0;
  const categoryTotal = charts?.categories.reduce((sum, item) => sum + item.value, 0) ?? 0;
  return (
    <section className={styles.page}>
      <header className={styles.welcome}>
        <div>
          <p>QUINTA-FEIRA, 6 DE AGOSTO</p>
          <h1>
            Olá, Kamilly! <span>✦</span>
          </h1>
          <h2>Aqui está o resumo completo da sua loja hoje.</h2>
        </div>
        <select aria-label="Período">
          <option>30 dias</option>
          <option>7 dias</option>
          <option>90 dias</option>
        </select>
      </header>
      <div className={styles.stats}>
        <StatCard
          icon={<TrendingUp />}
          label="Receita registrada"
          value={money(charts?.revenue ?? 0)}
          note={`${orderCount} pedidos no histórico`}
        />
        <StatCard
          icon={<ClipboardList />}
          label="Pedidos"
          value={String(orderCount)}
          note="Histórico completo"
        />
        <StatCard
          icon={<ShoppingBag />}
          label="Ticket médio"
          value={money(ticket)}
          note="Receita ÷ pedidos"
        />
        <StatCard
          icon={<Package />}
          label="Produtos vendidos"
          value={String(charts?.unitsSold ?? 0)}
          note="Soma das unidades vendidas"
        />
      </div>
      <div className={styles.charts}>
        <ChartCard
          title="Receita mensal"
          subtitle={`Abril a agosto · total ${money(charts?.revenue ?? 0)}`}
        >
          <ResponsiveContainer>
            <AreaChart
              data={charts?.monthly ?? []}
              margin={{ top: 10, right: 10, left: 8, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7b0715" />
                  <stop offset="52%" stopColor="#db1730" />
                  <stop offset="100%" stopColor="#ff6b7b" />
                </linearGradient>
                <linearGradient id="revenueArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e31b36" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#5d0712" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.07)" vertical={false} />
              <XAxis dataKey="name" tick={axis} axisLine={false} tickLine={false} />
              <YAxis
                tick={axis}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `R$ ${Number(value).toLocaleString("pt-BR")}`}
              />
              <Tooltip contentStyle={chartTooltip} formatter={(value) => money(Number(value))} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="url(#revenueLine)"
                strokeWidth={3}
                fill="url(#revenueArea)"
                activeDot={{ r: 5, fill: "#ff8b97", stroke: "#fff1e3" }}
              >
                <LabelList
                  dataKey="value"
                  position="top"
                  fill="#c9bbb6"
                  fontSize={9}
                  formatter={(value: unknown) =>
                    money(Number(value)).replace("R$ ", "R$ ").replace(",00", "")
                  }
                />
              </Area>
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Pedidos por período" subtitle="Pedidos reais de agosto por dia da semana">
          <ResponsiveContainer>
            <BarChart
              data={charts?.period ?? []}
              margin={{ top: 8, right: 10, left: -10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="periodBar" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#7d0714" />
                  <stop offset="58%" stopColor="#c91027" />
                  <stop offset="100%" stopColor="#ff596b" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
              <XAxis dataKey="name" tick={axis} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={axis} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={chartTooltip}
                formatter={(value) => [`${value} pedidos`, "Volume"]}
              />
              <Bar dataKey="value" fill="url(#periodBar)" radius={[8, 8, 3, 3]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Produtos mais vendidos" subtitle="Unidades registradas por produto">
          <ResponsiveContainer>
            <BarChart
              data={charts?.best ?? []}
              layout="vertical"
              margin={{ top: 8, right: 14, left: 18, bottom: 0 }}
            >
              <defs>
                <linearGradient id="bestBar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#720711" />
                  <stop offset="50%" stopColor="#c91027" />
                  <stop offset="100%" stopColor="#ff6475" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.06)" horizontal={false} />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={axis}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                dataKey="name"
                type="category"
                width={94}
                tick={axis}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={chartTooltip}
                formatter={(value) => [`${value} unidades`, "Vendas"]}
              />
              <Bar dataKey="value" fill="url(#bestBar)" radius={[3, 9, 9, 3]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Estoque" subtitle="Unidades disponíveis e com estoque baixo">
          <div className={styles.stockVisual}>
            <div className={styles.stockDonut}>
              <ResponsiveContainer>
                <PieChart>
                  <defs>
                    <linearGradient id="stockAvailable" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ff596b" />
                      <stop offset="100%" stopColor="#8e0717" />
                    </linearGradient>
                    <linearGradient id="stockLow" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f0c56b" />
                      <stop offset="100%" stopColor="#ad681d" />
                    </linearGradient>
                    <linearGradient id="stockOut" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#776f75" />
                      <stop offset="100%" stopColor="#302b30" />
                    </linearGradient>
                  </defs>
                  <Pie
                    data={charts?.stock ?? []}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={54}
                    outerRadius={82}
                    paddingAngle={3}
                    stroke="rgba(255,255,255,.28)"
                    strokeWidth={1}
                  >
                    {["url(#stockAvailable)", "url(#stockLow)", "url(#stockOut)"].map(
                      (fill, index) => (
                        <Cell
                          key={fill}
                          fill={fill}
                          opacity={(charts?.stock[index]?.value ?? 0) === 0 ? 0.25 : 1}
                        />
                      ),
                    )}
                  </Pie>
                  <text x="50%" y="46%" textAnchor="middle" className={styles.stockTotal}>
                    {stockTotal}
                  </text>
                  <text x="50%" y="57%" textAnchor="middle" className={styles.stockUnit}>
                    unidades
                  </text>
                  <Tooltip
                    contentStyle={chartTooltip}
                    formatter={(value) => [`${value} unidades`, "Estoque"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className={styles.stockLegend} aria-label="Resumo do estoque">
              {(charts?.stock ?? []).map((item, index) => (
                <li key={item.name}>
                  <i data-tone={index} />
                  <span>
                    <strong>{item.name}</strong>
                    <small>
                      {item.value} un. ·{" "}
                      {stockTotal ? Math.round((item.value / stockTotal) * 100) : 0}%
                    </small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ChartCard>
        <ChartCard title="Vendas por categoria" subtitle="Participação real no faturamento">
          <div className={styles.stockVisual}>
            <div className={styles.stockDonut}>
              <ResponsiveContainer>
                <PieChart>
                  <defs>
                    <linearGradient id="categoryA" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ff596b" />
                      <stop offset="100%" stopColor="#980719" />
                    </linearGradient>
                    <linearGradient id="categoryB" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ff8a95" />
                      <stop offset="100%" stopColor="#b91835" />
                    </linearGradient>
                    <linearGradient id="categoryC" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f3ce78" />
                      <stop offset="100%" stopColor="#a96a20" />
                    </linearGradient>
                  </defs>
                  <Pie
                    data={charts?.categories ?? []}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={82}
                    innerRadius={54}
                    paddingAngle={3}
                    stroke="rgba(255,255,255,.28)"
                  >
                    {["url(#categoryA)", "url(#categoryB)", "url(#categoryC)"].map((fill) => (
                      <Cell key={fill} fill={fill} />
                    ))}
                  </Pie>
                  <text x="50%" y="46%" textAnchor="middle" className={styles.categoryTotal}>
                    {money(categoryTotal)}
                  </text>
                  <text x="50%" y="57%" textAnchor="middle" className={styles.stockUnit}>
                    faturamento
                  </text>
                  <Tooltip
                    contentStyle={chartTooltip}
                    formatter={(value) => money(Number(value))}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul
              className={`${styles.stockLegend} ${styles.categoryLegend}`}
              aria-label="Resumo de vendas por categoria"
            >
              {(charts?.categories ?? []).map((item, index) => (
                <li key={item.name}>
                  <i data-tone={index} />
                  <span>
                    <strong>{item.name}</strong>
                    <small>
                      {money(item.value)} ·{" "}
                      {categoryTotal ? Math.round((item.value / categoryTotal) * 100) : 0}%
                    </small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ChartCard>
      </div>
      <div className={styles.orders}>
        <h3>Últimos pedidos</h3>
        {loading ? <Loading /> : <Table rows={orders} columns={columns} />}
      </div>
    </section>
  );
}
