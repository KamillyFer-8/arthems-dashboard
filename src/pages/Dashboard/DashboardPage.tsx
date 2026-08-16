import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ClipboardList, Package, ShoppingBag, TrendingUp } from "lucide-react";
import { Badge, ChartCard, Loading, StatCard, Table } from "../../components/ui";
import { ordersService } from "../../services/orders.service";
import { useAsync } from "../../hooks/useAsync";
import type { GridColDef } from "@mui/x-data-grid";
import type { Order } from "../../types";
import styles from "./DashboardPage.module.css";

const monthly = [
  { name: "Jan", value: 24 },
  { name: "Fev", value: 29 },
  { name: "Mar", value: 27 },
  { name: "Abr", value: 35 },
  { name: "Mai", value: 39 },
  { name: "Jun", value: 37 },
  { name: "Jul", value: 43 },
  { name: "Ago", value: 48 },
];
const period = [
  { name: "Seg", value: 38 },
  { name: "Ter", value: 52 },
  { name: "Qua", value: 47 },
  { name: "Qui", value: 61 },
  { name: "Sex", value: 74 },
  { name: "Sáb", value: 57 },
  { name: "Dom", value: 42 },
];
const best = [
  { name: "Apollo", value: 84 },
  { name: "Arqueira", value: 68 },
  { name: "Forged", value: 61 },
  { name: "Ares", value: 49 },
];
const stock = [
  { name: "Disponível", value: 207 },
  { name: "Baixo", value: 13 },
  { name: "Esgotado", value: 0 },
];
const categories = [
  { name: "Coleção Oficial", value: 55 },
  { name: "Premium", value: 28 },
  { name: "Essential", value: 17 },
];
const colors = ["#b70e1c", "#e14250", "#d1a84e", "#6b6460"];
const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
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
  const { data: orders, loading } = useAsync(ordersService.list);
  return (
    <section className={styles.page}>
      <header className={styles.welcome}>
        <div>
          <p>QUARTA-FEIRA, 5 DE AGOSTO</p>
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
          label="Receita do mês"
          value="R$ 58.952"
          note="+12,5% vs. julho"
        />
        <StatCard icon={<ClipboardList />} label="Pedidos" value="384" note="29 novos hoje" />
        <StatCard
          icon={<ShoppingBag />}
          label="Ticket médio"
          value="R$ 153,52"
          note="+3,1% no período"
        />
        <StatCard
          icon={<Package />}
          label="Produtos vendidos"
          value="612"
          note="2 modelos com estoque baixo"
        />
      </div>
      <div className={styles.charts}>
        <ChartCard title="Receita mensal" subtitle="Valores em milhares de reais">
          <ResponsiveContainer>
            <LineChart data={monthly}>
              <CartesianGrid stroke="#302b2b" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line dataKey="value" stroke="#d11729" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Pedidos por período" subtitle="Volume nos últimos 7 dias">
          <ResponsiveContainer>
            <BarChart data={period}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#b70e1c" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Produtos mais vendidos" subtitle="Unidades por produto">
          <ResponsiveContainer>
            <BarChart data={best} layout="vertical">
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={60} />
              <Tooltip />
              <Bar dataKey="value" fill="#d11729" radius={[0, 5, 5, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Estoque" subtitle="Distribuição das unidades">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={stock} dataKey="value" innerRadius={48} outerRadius={78}>
                {stock.map((_, i) => (
                  <Cell key={i} fill={colors[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Vendas por categoria" subtitle="Participação no faturamento">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={categories} dataKey="value" outerRadius={78} label>
                {categories.map((_, i) => (
                  <Cell key={i} fill={colors[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className={styles.orders}>
        <h3>Últimos pedidos</h3>
        {loading ? <Loading /> : <Table rows={orders ?? []} columns={columns} />}
      </div>
    </section>
  );
}
