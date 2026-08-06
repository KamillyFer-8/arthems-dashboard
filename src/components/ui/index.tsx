import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import {
  CircularProgress,
  Dialog,
  Pagination as MuiPagination,
  Skeleton as MuiSkeleton,
  Tooltip,
} from "@mui/material";
import { DataGrid, type GridColDef, type GridValidRowModel } from "@mui/x-data-grid";
import { Search } from "lucide-react";
import styles from "./UI.module.css";

export function Button({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`${styles.button} ${className}`} {...props} />;
}
export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={styles.input} {...props} />;
}
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <article className={`${styles.card} ${className}`}>{children}</article>;
}
export function StatCard({
  label,
  value,
  note,
  icon,
}: {
  label: string;
  value: string;
  note: string;
  icon: ReactNode;
}) {
  return (
    <Card className={styles.statCard}>
      <span className={styles.icon}>{icon}</span>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        <small>{note}</small>
      </div>
    </Card>
  );
}
export function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <Card className={styles.chartCard}>
      <header>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </header>
      <div className={styles.chartBody}>{children}</div>
    </Card>
  );
}
export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "good" | "warn" | "bad" | "neutral";
}) {
  return (
    <span className={`${styles.badge} ${styles[tone]}`}>
      <i />
      {children}
    </span>
  );
}
export function SearchBar({
  value,
  onChange,
  placeholder = "Buscar...",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className={styles.search}>
      <Search size={18} />
      <input
        aria-label="Buscar"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
export function Modal({
  open,
  title,
  children,
  onClose,
  actions,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  actions?: ReactNode;
}) {
  return (
    <Dialog open={open} onClose={onClose} PaperProps={{ className: styles.dialog }}>
      <h2>{title}</h2>
      <div>{children}</div>
      {actions && <footer>{actions}</footer>}
    </Dialog>
  );
}
export function Table<T extends GridValidRowModel>({
  rows,
  columns,
  loading = false,
}: {
  rows: T[];
  columns: GridColDef<T>[];
  loading?: boolean;
}) {
  return (
    <div className={styles.table}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        hideFooter
        disableRowSelectionOnClick
        rowHeight={72}
        columnHeaderHeight={52}
        slots={{ noRowsOverlay: EmptyState }}
        sx={{
          backgroundColor: "#080708",
          color: "#d8cfcb",
          "& .MuiDataGrid-main, & .MuiDataGrid-virtualScroller, & .MuiDataGrid-row, & .MuiDataGrid-filler":
            {
              backgroundColor: "#080708",
            },
          "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
            backgroundColor: "#0d0a0b",
          },
          "& .MuiDataGrid-cell, & .MuiDataGrid-columnHeader": {
            borderColor: "#3a2227",
          },
          "& .MuiDataGrid-row:hover": { backgroundColor: "#1d0a0e" },
        }}
      />
    </div>
  );
}
export function Pagination({
  page,
  count,
  onChange,
}: {
  page: number;
  count: number;
  onChange: (page: number) => void;
}) {
  return (
    <MuiPagination
      page={page}
      count={count}
      onChange={(_, value) => onChange(value)}
      color="primary"
    />
  );
}
export function EmptyState() {
  return (
    <div className={styles.empty}>
      <Search />
      <strong>Nenhum resultado</strong>
      <p>Tente ajustar a busca ou os filtros.</p>
    </div>
  );
}
export function Loading() {
  return (
    <div className={styles.loading} role="status" aria-label="Carregando">
      <CircularProgress size={30} />
      <span>Carregando dados...</span>
    </div>
  );
}
export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div aria-label="Carregando conteúdo">
      {Array.from({ length: lines }, (_, index) => (
        <MuiSkeleton key={index} height={42} />
      ))}
    </div>
  );
}
export function IconButton({
  label,
  children,
  onClick,
}: {
  label: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Tooltip title={label}>
      <button className={styles.iconButton} aria-label={label} onClick={onClick}>
        {children}
      </button>
    </Tooltip>
  );
}
