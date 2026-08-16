import { Menu, MenuItem } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import { ChevronDown, Eye, Pencil, Plus, Trash2, TrendingUp } from "lucide-react";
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
import type { Order, ShirtSize, Status } from "../../types";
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
  date?: string;
  payment?: string;
  address?: string;
  items?: number;
  phone?: string;
  since?: string;
  history?: Order[];
  size?: Order["size"];
  sizes?: ShirtSize[];
  stockBySize?: Record<ShirtSize, number>;
}
const shirtSizes: ShirtSize[] = ["PP", "P", "M", "G", "GG", "G1", "G2"];
const emptySizeStock = (): Record<ShirtSize, string> => ({
  PP: "0",
  P: "0",
  M: "0",
  G: "0",
  GG: "0",
  G1: "0",
  G2: "0",
});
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
    ["LTV médio", "R$ 710"],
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
      sizes: p.sizes,
      stockBySize: p.stockBySize,
    }));
  if (type === "orders")
    return (await ordersService.list()).map((o) => ({
      id: o.id,
      primary: `#${o.id}`,
      secondary: o.customer,
      detail: o.product,
      value: money(o.total),
      status: o.status,
      date: o.date,
      payment: o.payment,
      address: o.address,
      items: o.items,
      size: o.size,
    }));
  if (type === "customers") {
    const [customers, orders] = await Promise.all([customersService.list(), ordersService.list()]);
    return customers.map((c) => ({
      id: c.id,
      primary: c.name,
      secondary: c.email,
      detail: `${c.orders} pedidos`,
      value: money(c.total),
      status: c.status,
      phone: c.phone,
      since: c.since,
      history: orders.filter((order) => order.customer === c.name),
    }));
  }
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
  const [stockBySize, setStockBySize] = useState<Record<ShirtSize, string>>(emptySizeStock);
  const [orderStatus, setOrderStatus] = useState<Status>("Processando");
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
    setStockBySize(
      Object.fromEntries(
        shirtSizes.map((size) => [size, String(row?.stockBySize?.[size] ?? 0)]),
      ) as Record<ShirtSize, string>,
    );
    setOrderStatus((row?.status as Status) ?? "Processando");
    setModal(true);
  };
  const save = async () => {
    const parsedStockBySize = Object.fromEntries(
      shirtSizes.map((size) => [size, Math.max(0, Number(stockBySize[size]) || 0)]),
    ) as Record<ShirtSize, number>;
    const totalStock = Object.values(parsedStockBySize).reduce((sum, value) => sum + value, 0);
    if (type === "products") {
      if (editing)
        await productsService.update(Number(editing.id), {
          name,
          price: Number(price),
          stock: totalStock,
          stockBySize: parsedStockBySize,
        });
      else
        await productsService.create({
          name,
          sku: `ART-${Date.now().toString().slice(-3)}`,
          category: "Essential",
          price: Number(price),
          stock: totalStock,
          status: "Ativo",
          imageFront: "/products/drop-20.png",
          imageBack: "/products/drop-19.png",
          color: "Off-white",
          sizes: ["PP", "P", "M", "G", "GG", "G1", "G2"],
          stockBySize: parsedStockBySize,
        });
    } else if (type === "orders" && editing)
      await ordersService.updateStatus(String(editing.id), orderStatus);
    else if (type === "inventory" && editing)
      await productsService.update(Number(editing.id), {
        stock: totalStock,
        stockBySize: parsedStockBySize,
      });
    else if (type === "customers" && !editing) await customersService.create(name);
    else if (type === "coupons") {
      if (editing) await couponsService.toggle(Number(editing.id), editing.status !== "Ativo");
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
          <button
            aria-label={`${type === "orders" || type === "customers" ? "Visualizar" : "Editar"} ${row.primary}`}
            onClick={() => openForm(row)}
          >
            {type === "orders" || type === "customers" ? <Eye size={15} /> : <Pencil size={15} />}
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
        {(["products", "customers", "coupons"] as PageType[]).includes(type) && (
          <Button onClick={() => openForm()}>
            <Plus size={16} /> Adicionar novo
          </Button>
        )}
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
              <small>Tamanhos: {product.sizes?.join(" · ")}</small>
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
        title={
          editing
            ? `${type === "orders" || type === "customers" ? "Detalhes de" : "Editar"} ${editing.primary}`
            : `Novo registro em ${title[0]}`
        }
        onClose={() => setModal(false)}
        actions={
          <>
            <button className={styles.cancel} onClick={() => setModal(false)}>
              Cancelar
            </button>
            {type !== "customers" || !editing ? (
              <Button onClick={() => void save()}>
                {type === "orders" ? "Atualizar status" : "Salvar"}
              </Button>
            ) : null}
          </>
        }
      >
        <div className={styles.form}>
          {editing?.imageFront && (
            <>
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
              <p className={styles.sizeList}>
                <strong>Tamanhos disponíveis:</strong> {editing.sizes?.join(" · ")}
              </p>
            </>
          )}
          {type === "orders" && editing ? (
            <div className={styles.details} data-testid="order-details">
              <dl>
                <div>
                  <dt>Cliente</dt>
                  <dd>{editing.secondary}</dd>
                </div>
                <div>
                  <dt>Produto</dt>
                  <dd>{editing.detail}</dd>
                </div>
                <div>
                  <dt>Tamanho</dt>
                  <dd>{editing.size}</dd>
                </div>
                <div>
                  <dt>Data</dt>
                  <dd>{editing.date}</dd>
                </div>
                <div>
                  <dt>Pagamento</dt>
                  <dd>{editing.payment}</dd>
                </div>
                <div>
                  <dt>Entrega</dt>
                  <dd>{editing.address}</dd>
                </div>
                <div>
                  <dt>Itens</dt>
                  <dd>{editing.items}</dd>
                </div>
                <div>
                  <dt>Total</dt>
                  <dd>{editing.value}</dd>
                </div>
              </dl>
              <label>
                Status do pedido
                <select
                  aria-label="Status do pedido"
                  value={orderStatus}
                  onChange={(event) => setOrderStatus(event.target.value as Status)}
                >
                  {(["Pago", "Processando", "Enviado", "Cancelado"] as Status[]).map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>
          ) : type === "customers" && editing ? (
            <div className={styles.details} data-testid="customer-details">
              <dl>
                <div>
                  <dt>E-mail</dt>
                  <dd>{editing.secondary}</dd>
                </div>
                <div>
                  <dt>Telefone</dt>
                  <dd>{editing.phone}</dd>
                </div>
                <div>
                  <dt>Cliente desde</dt>
                  <dd>{editing.since}</dd>
                </div>
                <div>
                  <dt>Total investido</dt>
                  <dd>{editing.value}</dd>
                </div>
              </dl>
              <h3>Histórico de pedidos</h3>
              {editing.history?.length ? (
                editing.history.map((order) => (
                  <article className={styles.historyItem} key={order.id}>
                    <strong>{order.id}</strong>
                    <span>
                      {order.product} · Tam. {order.size}
                    </span>
                    <Badge tone={badgeTone(order.status)}>{order.status}</Badge>
                  </article>
                ))
              ) : (
                <p>Nenhum pedido encontrado para esta cliente.</p>
              )}
            </div>
          ) : (
            <label>
              Nome
              <Input
                aria-label="Nome"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Nome do registro"
                required
              />
            </label>
          )}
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
            <fieldset className={styles.sizeStock}>
              <legend>Estoque por tamanho</legend>
              <div className={styles.sizeGrid}>
                {shirtSizes.map((size) => (
                  <label key={size}>
                    <span>{size}</span>
                    <Input
                      aria-label={`Quantidade tamanho ${size}`}
                      type="number"
                      min="0"
                      value={stockBySize[size]}
                      onChange={(event) =>
                        setStockBySize((current) => ({
                          ...current,
                          [size]: event.target.value,
                        }))
                      }
                    />
                  </label>
                ))}
              </div>
              <p>
                Total em estoque:{" "}
                <strong>
                  {Object.values(stockBySize).reduce((sum, value) => sum + (Number(value) || 0), 0)}
                </strong>
              </p>
            </fieldset>
          )}
        </div>
      </Modal>
    </section>
  );
}
