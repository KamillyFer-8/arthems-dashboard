import { Drawer, Menu, MenuItem, Snackbar } from "@mui/material";
import {
  Bell,
  CircleHelp,
  ClipboardList,
  Gift,
  LayoutDashboard,
  Menu as MenuIcon,
  Package,
  Search,
  Settings,
  Users,
  Warehouse,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import styles from "./AppLayout.module.css";
const links = [
  ["/dashboard", "Visão geral", LayoutDashboard],
  ["/produtos", "Produtos", Package],
  ["/pedidos", "Pedidos", ClipboardList],
  ["/clientes", "Clientes", Users],
  ["/estoque", "Estoque", Warehouse],
  ["/cupons", "Cupons", Gift],
] as const;
function Sidebar({ close }: { close?: () => void }) {
  return (
    <aside className={styles.sidebar} data-testid="sidebar">
      <div className={styles.brand}>
        <img className={styles.brandSymbol} src="/brand/arthems-symbol.webp" alt="" />
        <img className={styles.brandWordmark} src="/brand/arthems-wordmark.webp" alt="ARTHEMS" />
      </div>
      <nav aria-label="Navegação principal">
        <p>MENU</p>
        {links.map(([to, label, Icon]) => (
          <NavLink
            key={to}
            to={to}
            onClick={close}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            <Icon size={19} />
            {label}
            {label === "Pedidos" && <b>12</b>}
          </NavLink>
        ))}
        <p>SISTEMA</p>
        <NavLink to="/configuracoes" onClick={close}>
          <Settings size={19} />
          Configurações
        </NavLink>
        <NavLink to="/ajuda" onClick={close}>
          <CircleHelp size={19} />
          Central de ajuda
        </NavLink>
      </nav>
      <div className={styles.promo}>
        <Gift size={18} />
        <strong>ARTHEMS Pro</strong>
        <p>Relatórios e recursos avançados para sua marca.</p>
        <NavLink to="/planos" onClick={close} className={styles.planLink}>
          Conhecer planos
        </NavLink>
      </div>
      <div className={styles.profile}>
        <span>KM</span>
        <div>
          <strong>Kamilly Araújo</strong>
          <small>Administradora</small>
        </div>
      </div>
    </aside>
  );
}
export function AppLayout() {
  const {
    sidebarOpen,
    setSidebar,
    search,
    setSearch,
    notifications,
    clearNotification,
    user,
    logout,
    theme,
    preferences,
  } = useAppStore();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();
  return (
    <div className={styles.shell} data-theme={theme} data-compact={preferences.compactMode}>
      <div className={styles.desktop}>
        <Sidebar />
      </div>
      <Drawer
        open={sidebarOpen}
        onClose={() => setSidebar(false)}
        PaperProps={{ className: styles.drawer }}
      >
        <Sidebar close={() => setSidebar(false)} />
      </Drawer>
      <div className={styles.content}>
        <header className={styles.header}>
          <button
            className={styles.mobileMenu}
            aria-label="Abrir menu"
            onClick={() => setSidebar(true)}
          >
            <MenuIcon />
          </button>
          <label>
            <Search size={18} />
            <input
              aria-label="Busca global"
              placeholder="Buscar pedido, produto ou cliente..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <div className={styles.headerActions}>
            <button aria-label="Notificações">
              <Bell size={20} />
              <i />
            </button>
            <button className={styles.user} onClick={(event) => setAnchor(event.currentTarget)}>
              <span>{user?.initials}</span>
              {user?.name.split(" ")[0]}
            </button>
            <Menu
              anchorEl={anchor}
              open={Boolean(anchor)}
              onClose={() => setAnchor(null)}
              slotProps={{ paper: { className: styles.accountMenu } }}
            >
              <MenuItem
                onClick={() => {
                  navigate("/configuracoes");
                  setAnchor(null);
                }}
              >
                Meu perfil
              </MenuItem>
              <MenuItem
                onClick={() => {
                  navigate("/trocar-senha");
                  setAnchor(null);
                }}
              >
                Trocar senha
              </MenuItem>
              <MenuItem
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                Sair
              </MenuItem>
            </Menu>
          </div>
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
      <Snackbar
        open={notifications.length > 0}
        autoHideDuration={3200}
        onClose={clearNotification}
        message={notifications[0] ?? ""}
      />
    </div>
  );
}
