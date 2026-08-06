"use client";

import { useMemo, useState } from "react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis,
} from "recharts";
import { Dialog, Menu, MenuItem, Snackbar, Tooltip } from "@mui/material";
import {
  Bell, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, ClipboardList, Clock3,
  Gift, LayoutDashboard, Menu as MenuIcon, Package, Search, Settings, ShoppingBag,
  Sparkles, TrendingUp, Users, Warehouse, X,
} from "lucide-react";
import styles from "./dashboard.module.css";

const sales = [
  { day: "01", value: 18000 }, { day: "05", value: 22500 }, { day: "09", value: 20500 },
  { day: "13", value: 32000 }, { day: "17", value: 28500 }, { day: "21", value: 41000 },
  { day: "25", value: 38500 }, { day: "30", value: 47500 },
];

const orders = [
  { id: "#ART-1048", customer: "Marina Costa", initials: "MC", color: "peach", product: "Bolsa Aurora", total: "R$ 489,90", status: "Pago", date: "Hoje, 14:32" },
  { id: "#ART-1047", customer: "Bruna Mendes", initials: "BM", color: "lilac", product: "Colar Celeste", total: "R$ 219,00", status: "Enviado", date: "Hoje, 13:18" },
  { id: "#ART-1046", customer: "Camila Rocha", initials: "CR", color: "mint", product: "Brinco Gaia", total: "R$ 159,90", status: "Processando", date: "Hoje, 11:45" },
  { id: "#ART-1045", customer: "Ana Beatriz", initials: "AB", color: "blue", product: "Kit Essência", total: "R$ 629,00", status: "Pago", date: "Ontem, 18:06" },
  { id: "#ART-1044", customer: "Isabela Lima", initials: "IL", color: "rose", product: "Pulseira Serena", total: "R$ 179,90", status: "Cancelado", date: "Ontem, 16:22" },
];

const menuItems = [
  { label: "Visão geral", icon: LayoutDashboard }, { label: "Produtos", icon: ShoppingBag },
  { label: "Pedidos", icon: ClipboardList, badge: "12" }, { label: "Clientes", icon: Users },
  { label: "Estoque", icon: Warehouse }, { label: "Cupons", icon: Gift },
];

const pageCopy: Record<string, { title: string; subtitle: string }> = {
  Produtos: { title: "Produtos", subtitle: "Gerencie seu catálogo e acompanhe o desempenho." },
  Pedidos: { title: "Pedidos", subtitle: "Acompanhe pedidos, pagamentos e entregas." },
  Clientes: { title: "Clientes", subtitle: "Conheça melhor quem escolhe a ARTHEMS." },
  Estoque: { title: "Estoque", subtitle: "Mantenha o inventário sempre sob controle." },
  Cupons: { title: "Cupons", subtitle: "Crie incentivos para as próximas compras." },
  Configurações: { title: "Configurações", subtitle: "Personalize sua conta e preferências." },
};

export default function DashboardApp() {
  const [active, setActive] = useState("Visão geral");
  const [period, setPeriod] = useState("30 dias");
  const [sidebar, setSidebar] = useState(false);
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState(false);
  const [toast, setToast] = useState(false);
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  const filtered = useMemo(() => orders.filter(o => `${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(search.toLowerCase())), [search]);

  const go = (label: string) => { setActive(label); setSidebar(false); };

  return (
    <div className={styles.shell}>
      <aside className={`${styles.sidebar} ${sidebar ? styles.sidebarOpen : ""}`}>
        <div className={styles.brand}><span className={styles.brandMark}>A</span><div><strong>ARTHEMS</strong><small>ATELIÊ & DESIGN</small></div></div>
        <button className={styles.closeSide} onClick={() => setSidebar(false)} aria-label="Fechar menu"><X size={20}/></button>
        <nav aria-label="Navegação principal">
          <p className={styles.navLabel}>MENU</p>
          {menuItems.map(({ label, icon: Icon, badge }) => <button key={label} onClick={() => go(label)} className={active === label ? styles.activeNav : ""}><Icon size={19}/><span>{label}</span>{badge && <b>{badge}</b>}</button>)}
          <p className={styles.navLabel}>SISTEMA</p>
          <button onClick={() => go("Configurações")} className={active === "Configurações" ? styles.activeNav : ""}><Settings size={19}/><span>Configurações</span></button>
          <button><CircleHelp size={19}/><span>Central de ajuda</span></button>
        </nav>
        <div className={styles.sidePromo}><span><Sparkles size={16}/></span><strong>ARTHEMS Pro</strong><p>Desbloqueie relatórios avançados e novos recursos.</p><button onClick={() => setToast(true)}>Conhecer planos</button></div>
        <div className={styles.profile}><span className={styles.avatar}>KM</span><div><strong>Kamilly Araújo</strong><small>Administradora</small></div><button aria-label="Opções"><ChevronRight size={17}/></button></div>
      </aside>
      {sidebar && <button className={styles.backdrop} onClick={() => setSidebar(false)} aria-label="Fechar menu"/>}

      <main className={styles.main}>
        <header className={styles.header}>
          <button className={styles.mobileMenu} onClick={() => setSidebar(true)} aria-label="Abrir menu"><MenuIcon size={22}/></button>
          <label className={styles.globalSearch}><Search size={19}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar pedido, produto ou cliente..."/><kbd>⌘ K</kbd></label>
          <div className={styles.headerActions}>
            <Tooltip title="Notificações"><button className={styles.iconButton} onClick={() => setToast(true)}><Bell size={20}/><i/></button></Tooltip>
            <button className={styles.userButton} onClick={e => setAnchor(e.currentTarget)}><span className={styles.avatar}>KM</span><span>Kamilly</span><ChevronDown size={16}/></button>
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}><MenuItem onClick={() => { go("Configurações"); setAnchor(null); }}>Meu perfil</MenuItem><MenuItem onClick={() => setAnchor(null)}>Sair</MenuItem></Menu>
          </div>
        </header>

        {active === "Visão geral" ? <>
          <section className={styles.welcome}>
            <div><p>QUARTA-FEIRA, 5 DE AGOSTO</p><h1>Olá, Kamilly! <span>✦</span></h1><h2>Aqui está o resumo da sua loja hoje.</h2></div>
            <div className={styles.period}><span>Período</span>{["7 dias", "30 dias", "90 dias"].map(p => <button key={p} onClick={() => setPeriod(p)} className={period === p ? styles.selected : ""}>{p}</button>)}</div>
          </section>

          <section className={styles.stats}>
            <Stat icon={<TrendingUp/>} tone="coral" label="Receita total" value="R$ 48.290,00" change="+12,5%" detail="vs. período anterior"/>
            <Stat icon={<ClipboardList/>} tone="purple" label="Pedidos" value="384" change="+8,2%" detail="29 novos hoje"/>
            <Stat icon={<Sparkles/>} tone="blue" label="Ticket médio" value="R$ 125,75" change="+3,1%" detail="vs. R$ 121,98"/>
            <Stat icon={<Package/>} tone="amber" label="Produtos vendidos" value="612" change="+15,4%" detail="48 unidades hoje"/>
          </section>

          <section className={styles.chartGrid}>
            <article className={`${styles.card} ${styles.revenueCard}`}>
              <div className={styles.cardHead}><div><h3>Receita mensal</h3><p>Desempenho das vendas em agosto</p></div><button onClick={() => setToast(true)}>Ver relatório <ChevronRight size={16}/></button></div>
              <div className={styles.chartSummary}><strong>R$ 48.290,00</strong><span>+12,5%</span><small> em relação a julho</small></div>
              <div className={styles.chart}><ResponsiveContainer width="100%" height="100%"><AreaChart data={sales} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}><defs><linearGradient id="arthemsRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b70e1c" stopOpacity={.52}/><stop offset="100%" stopColor="#b70e1c" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#302f2f" strokeDasharray="4 5" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#8d8985", fontSize: 11 }}/><YAxis axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}k`} tick={{ fill: "#8d8985", fontSize: 11 }}/><ChartTooltip contentStyle={{ borderRadius: 10, border: "1px solid #6c1119", background: "#111", color: "#ffefd7" }} formatter={(v) => [`R$ ${Number(v).toLocaleString("pt-BR")}`, "Receita"]}/><Area type="monotone" dataKey="value" stroke="#d11729" strokeWidth={3} fill="url(#arthemsRed)"/></AreaChart></ResponsiveContainer></div>
            </article>
            <article className={`${styles.card} ${styles.stockCard}`}><div className={styles.cardHead}><div><h3>Atenção ao estoque</h3><p>Produtos com estoque baixo</p></div><span className={styles.alertCount}>5 itens</span></div><div className={styles.stockList}><Stock color="cream" name="Bolsa Aurora" sku="ART-024" left={3}/><Stock color="blue" name="Colar Celeste" sku="ART-118" left={5}/><Stock color="coral" name="Brinco Gaia" sku="ART-091" left={7}/></div><button className={styles.fullButton} onClick={() => go("Estoque")}>Ver todos os produtos <ChevronRight size={16}/></button></article>
          </section>

          <section className={`${styles.card} ${styles.orders}`}>
            <div className={styles.cardHead}><div><h3>Últimos pedidos</h3><p>Acompanhe as vendas mais recentes da sua loja</p></div><button onClick={() => go("Pedidos")}>Ver todos os pedidos <ChevronRight size={16}/></button></div>
            <div className={styles.tableWrap}><table><thead><tr><th>PEDIDO</th><th>CLIENTE</th><th>PRODUTO</th><th>TOTAL</th><th>STATUS</th><th>DATA</th><th></th></tr></thead><tbody>{filtered.map(o => <tr key={o.id}><td><strong>{o.id}</strong></td><td><div className={styles.customer}><span className={styles[o.color]}>{o.initials}</span>{o.customer}</div></td><td>{o.product}</td><td><strong>{o.total}</strong></td><td><Status value={o.status}/></td><td>{o.date}</td><td><button onClick={() => setDialog(true)} aria-label={`Ver ${o.id}`}><ChevronRight size={17}/></button></td></tr>)}</tbody></table>{filtered.length === 0 && <div className={styles.empty}>Nenhum pedido encontrado para “{search}”.</div>}</div>
          </section>
        </> : <GenericPage active={active} search={search} onAdd={() => setDialog(true)}/>} 
      </main>

      <Dialog open={dialog} onClose={() => setDialog(false)} PaperProps={{ className: styles.dialog }}><button className={styles.dialogClose} onClick={() => setDialog(false)}><X/></button><span className={styles.dialogIcon}><ShoppingBag/></span><h2>{active === "Produtos" ? "Novo produto" : "Pedido #ART-1048"}</h2><p>{active === "Produtos" ? "O cadastro de produto está pronto para receber os dados do seu catálogo." : "Pagamento confirmado. O pedido está pronto para separação e envio."}</p><button className={styles.primary} onClick={() => { setDialog(false); setToast(true); }}>Entendi</button></Dialog>
      <Snackbar open={toast} autoHideDuration={3500} onClose={() => setToast(false)} message="Tudo certo! Sua ação foi registrada." anchorOrigin={{ vertical: "bottom", horizontal: "right" }}/>
    </div>
  );
}

function Stat({ icon, tone, label, value, change, detail }: { icon: React.ReactNode; tone: string; label: string; value: string; change: string; detail: string }) { return <article className={`${styles.stat} ${styles[tone]}`}><div className={styles.statTop}><span>{icon}</span><i><TrendingUp size={13}/> {change}</i></div><p>{label}</p><strong>{value}</strong><small>{detail}</small></article>; }
function Stock({ color, name, sku, left }: { color: string; name: string; sku: string; left: number }) { return <div className={styles.stockItem}><span className={`${styles.productPic} ${styles[color]}`}><ShoppingBag size={19}/></span><div><strong>{name}</strong><small>SKU {sku}</small></div><div className={styles.stockBar}><i><b style={{ width: `${left*9}%` }}/></i><small>{left} un.</small></div></div>; }
function Status({ value }: { value: string }) { return <span className={`${styles.status} ${styles[`status${value}`]}`}><i/>{value}</span>; }
function GenericPage({ active, search, onAdd }: { active: string; search: string; onAdd: () => void }) { const copy = pageCopy[active]; return <section className={styles.generic}><div className={styles.genericHead}><div><p>GESTÃO</p><h1>{copy.title}</h1><h2>{copy.subtitle}</h2></div><button className={styles.primary} onClick={onAdd}>+ Adicionar novo</button></div><article className={styles.card}><div className={styles.cardHead}><div><h3>{copy.title} recentes</h3><p>{search ? `Resultados para “${search}”` : "Visão atualizada do seu negócio"}</p></div><button>Filtrar <ChevronDown size={16}/></button></div><div className={styles.placeholderGrid}>{["Desempenho", "Em destaque", "Precisa de atenção"].map((x,i)=><div key={x}><span className={styles[`placeholderIcon${i}`]}>{i === 0 ? <TrendingUp/> : i === 1 ? <Sparkles/> : <Clock3/>}</span><strong>{x}</strong><p>{i === 0 ? "Indicadores positivos neste mês." : i === 1 ? "Os itens mais relevantes aparecem aqui." : "Nenhuma pendência urgente."}</p></div>)}</div></article></section>; }
