import { Menu, MenuItem } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import { ChevronDown, Pencil, Plus, Trash2, TrendingUp } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Input,
  Modal,
  Pagination,
  SearchBar,
  StatCard,
  Table,
} from "../../components/ui";
import { couponsService } from "../../services/coupons.service";
import { customersService } from "../../services/customers.service";
import { ordersService } from "../../services/orders.service";
import { productsService } from "../../services/products.service";
import { useAppStore } from "../../store/useAppStore";
import styles from "./ManagementPage.module.css";

type PageType = "products" | "orders" | "customers" | "inventory" | "coupons";
interface Row {
  id: string | number;
  primary: string;
  secondary: string;
  detail: string;
  value: string;
  status: string;
  stock?: number;
  price?: number;
  imageFront?: string;
  imageBack?: string;
  color?: string;
}
const copy = {
  products: ["Produtos", "Gerencie seu catálogo, preços e disponibilidade."],
  orders: ["Pedidos", "Acompanhe pagamentos, status e entregas."],
  customers: ["Clientes", "Consulte informações e histórico de compras."],
  inventory: ["Estoque", "Atualize quantidades e previna rupturas."],
  coupons: ["Cupons", "Cadastre, ative e acompanhe campanhas."],
} as const;
const stats = {
  products: [
    ["Modelos ativos", "13"],
    ["Mais vendido", "Camiseta Apollo"],
    ["Valor em estoque", "R$ 22.108"],
  ],
  orders: [
    ["Pedidos", "384"],
    ["Processando", "12"],
    ["Taxa de entrega", "96,4%"],
  ],
  customers: [
    ["Clientes ativos", "1.284"],
    ["Recorrentes", "42%"],
    ["LTV médio", "R$ 742"],
  ],
  inventory: [
    ["Unidades", "220"],
    ["Estoque baixo", "2"],
    ["Esgotados", "0"],
  ],
  coupons: [
    ["Cupons ativos", "8"],
    ["Usos", "146"],
    ["Receita influenciada", "R$ 12.840"],
  ],
} as const;
const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const badgeTone = (status: string) =>
  ["Ativo", "Pago", "VIP", "Enviado"].includes(status)
    ? "good"
    : ["Esgotado", "Cancelado", "Expirado"].includes(status)
      ? "bad"
      : ["Baixo", "Processando"].includes(status)
        ? "warn"
        : "neutral";

async function loadRows(type: PageType): Promise<Row[]> {
  if (type === "products" || type === "inventory")
    return (await productsService.list()).map((p) => ({
      id: p.id,
      primary: p.name,
      secondary: p.sku,
      detail: type === "inventory" ? p.category : p.category,
      value: type === "inventory" ? `${p.stock} un.` : money(p.price),
      status:
        type === "inventory"
          ? p.stock === 0
            ? "Esgotado"
            : p.stock < 8
              ? "Baixo"
              : "Ativo"
          : p.status,
      stock: p.stock,
      price: p.price,
      imageFront: p.imageFront,
      imageBack: p.imageBack,
      color: p.color,
    }));
  if (type === "orders")
    return (await ordersService.list()).map((o) => ({
      id: o.id,
      primary: `#${o.id}`,
      secondary: o.customer,
      detail: o.product,
      value: money(o.total),
      status: o.status,
    }));
  if (type === "customers")
    return (await customersService.list()).map((c) => ({
      id: c.id,
      primary: c.name,
      secondary: c.email,
      detail: `${c.orders} pedidos`,
      value: money(c.total),
      status: c.status,
    }));
  return (await couponsService.list()).map((c) => ({
    id: c.id,
    primary: c.code,
    secondary: c.expiresAt,
    detail: `${c.uses} usos`,
    value: c.benefit,
    status: c.active ? "Ativo" : "Expirado",
  }));
}

export function ManagementPage({ type }: { type: PageType }) {
  const globalSearch = useAppStore((s) => s.search);
  const notify = useAppStore((s) => s.notify);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [page, setPage] = useState(1);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true);
    setRows(await loadRows(type));
    setLoading(false);
  }, [type]);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  useEffect(() => {
    setPage(1);
  }, [type, localSearch, filter]);
  const query = `${globalSearch} ${localSearch}`.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      rows.filter(
        (r) =>
          (!query || Object.values(r).join(" ").toLowerCase().includes(query)) &&
          (filter === "Todos" || r.status === filter),
      ),
    [rows, query, filter],
  );
  const pageRows = filtered.slice((page - 1) * 4, page * 4);
  const title = copy[type];
  const openForm = (row?: Row) => {
    setEditing(row ?? null);
    setName(row?.primary ?? "");
    setPrice(row?.price?.toString() ?? "");
    setStock(row?.stock?.toString() ?? "");
    setModal(true);
  };
  const save = async () => {
    if (type === "products") {
      if (editing)
        await productsService.update(Number(editing.id), {
          name,
          price: Number(price),
          stock: Number(stock),
        });
      else
        await productsService.create({
          name,
          sku: `ART-${Date.now().toString().slice(-3)}`,
          category: "Essential",
          price: Number(price),
          stock: Number(stock),
          status: "Ativo",
          imageFront: "/products/drop-20.png",
          imageBack: "/products/drop-19.png",
          color: "Off-white",
          sizes: ["P", "M", "G", "GG"],
        });
    } else if (type === "inventory" && editing)
      await productsService.update(Number(editing.id), { stock: Number(stock) });
    else if (type === "customers" && !editing) await customersService.create(name);
    else if (type === "coupons") {
      if (editing) await couponsService.toggle(Number(editing.id));
      else await couponsService.create(name);
    }
    setModal(false);
    notify(editing ? "Registro atualizado com sucesso." : "Registro cadastrado com sucesso.");
    await refresh();
  };
  const remove = async (row: Row) => {
    if (type === "products") await productsService.remove(Number(row.id));
    if (type === "coupons") await couponsService.remove(Number(row.id));
    setRows((current) => current.filter((item) => item.id !== row.id));
    notify("Registro excluído com sucesso.");
  };
  const columns: GridColDef<Row>[] = [
    {
      field: "primary",
      headerName: title[0].toUpperCase(),
      flex: 1.5,
      renderCell: ({ row }) => (
        <div className={styles.primary}>
          {row.imageFront && <img src={row.imageFront} alt="" />}
          <div>
            <strong>{row.primary}</strong>
            <small>{row.secondary}</small>
          </div>
        </div>
      ),
    },
    { field: "detail", headerName: type === "inventory" ? "CATEGORIA" : "DETALHES", flex: 1 },
    { field: "value", headerName: type === "inventory" ? "QUANTIDADE" : "VALOR", flex: 1 },
    {
      field: "status",
      headerName: "STATUS",
      flex: 1,
      renderCell: ({ value }) => <Badge tone={badgeTone(value)}>{value}</Badge>,
    },
    {
      field: "actions",
      headerName: "AÇÕES",
      width: 110,
      sortable: false,
      renderCell: ({ row }) => (
        <div className={styles.actions}>
          <button aria-label={`Editar ${row.primary}`} onClick={() => openForm(row)}>
            <Pencil size={15} />
          </button>
          {(type === "products" || type === "coupons") && (
            <button aria-label={`Excluir ${row.primary}`} onClick={() => void remove(row)}>
              <Trash2 size={15} />
            </button>
          )}
        </div>
      ),
    },
  ];
  return (
    <section className={styles.page}>
      <header className={styles.heading}>
        <div>
          <p>GESTÃO</p>
          <h1>{title[0]}</h1>
          <span>{title[1]}</span>
        </div>
        <Button onClick={() => openForm()}>
          <Plus size={16} /> Adicionar novo
        </Button>
      </header>
      <div className={styles.stats}>
        {stats[type].map(([label, value]) => (
          <StatCard
            key={label}
            icon={<TrendingUp />}
            label={label}
            value={value}
            note="Atualizado agora"
          />
        ))}
      </div>
      {type === "products" && (
        <section className={styles.gallery} aria-label="Catálogo visual do drop">
          {rows.map((product) => (
            <button key={product.id} onClick={() => openForm(product)}>
              <div>
                <img src={product.imageFront} alt={`Frente da ${product.primary}`} />
              </div>
              <span>{product.secondary}</span>
              <strong>{product.primary}</strong>
              <small>
                {product.color} · {product.value}
              </small>
            </button>
          ))}
        </section>
      )}
      <Card className={styles.panel}>
        <header className={styles.toolbar}>
          <SearchBar
            value={localSearch}
            onChange={setLocalSearch}
            placeholder={`Buscar em ${title[0].toLowerCase()}...`}
          />
          <button className={styles.filter} onClick={(event) => setAnchor(event.currentTarget)}>
            Status: {filter}
            <ChevronDown size={15} />
          </button>
          <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
            {["Todos", "Ativo", "Baixo", "Pago", "Processando", "Expirado"].map((item) => (
              <MenuItem
                key={item}
                onClick={() => {
                  setFilter(item);
                  setAnchor(null);
                }}
              >
                {item}
              </MenuItem>
            ))}
          </Menu>
        </header>
        <Table rows={pageRows} columns={columns} loading={loading} />
        <footer className={styles.footer}>
          <span>{filtered.length} registros encontrados</span>
          <Pagination
            page={page}
            count={Math.max(1, Math.ceil(filtered.length / 4))}
            onChange={setPage}
          />
        </footer>
      </Card>
      <Modal
        open={modal}
        title={editing ? `Editar ${editing.primary}` : `Novo registro em ${title[0]}`}
        onClose={() => setModal(false)}
        actions={
          <>
            <button className={styles.cancel} onClick={() => setModal(false)}>
              Cancelar
            </button>
            <Button onClick={() => void save()}>Salvar</Button>
          </>
        }
      >
        <div className={styles.form}>
          {editing?.imageFront && (
            <div className={styles.productViews}>
              <figure>
                <img src={editing.imageFront} alt={`Frente da ${editing.primary}`} />
                <figcaption>Frente</figcaption>
              </figure>
              <figure>
                <img src={editing.imageBack} alt={`Costas da ${editing.primary}`} />
                <figcaption>Costas</figcaption>
              </figure>
            </div>
          )}
          <label>
            Nome
            <Input
              aria-label="Nome"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nome do registro"
            />
          </label>
          {type === "products" && (
            <label>
              Preço
              <Input
                aria-label="Preço"
                type="number"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              />
            </label>
          )}
          {(type === "products" || type === "inventory") && (
            <label>
              Quantidade
              <Input
                aria-label="Quantidade"
                type="number"
                value={stock}
                onChange={(event) => setStock(event.target.value)}
              />
            </label>
          )}
        </div>
      </Modal>
    </section>
  );
}
