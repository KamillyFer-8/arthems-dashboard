import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Pagination } from "../components/ui";
import { AppLayout } from "../layouts/AppLayout";
import { ManagementPage } from "../pages/Management/ManagementPage";
import { SettingsPage } from "../pages/Settings/SettingsPage";
import { useAppStore } from "../store/useAppStore";

test("filtro de status atualiza a listagem", async () => {
  render(<ManagementPage type="products" />);
  await screen.findAllByText("Camiseta Artemis Washed");
  await userEvent.click(screen.getByRole("button", { name: /status: todos/i }));
  await userEvent.click(await screen.findByRole("menuitem", { name: "Baixo" }));
  await waitFor(() => expect(screen.getByText("2 registros encontrados")).toBeInTheDocument());
}, 10000);

test("paginação dispara a troca de página", async () => {
  const change = jest.fn();
  render(<Pagination page={1} count={3} onChange={change} />);
  await userEvent.click(screen.getByRole("button", { name: /go to page 2/i }));
  expect(change).toHaveBeenCalledWith(2);
});

test("pedido possui visualização detalhada", async () => {
  render(<ManagementPage type="orders" />);
  await screen.findByText("#ART-1048");
  await userEvent.click(screen.getByRole("button", { name: /visualizar #ART-1048/i }));
  expect(await screen.findByTestId("order-details")).toHaveTextContent("Cartão de crédito");
  expect(screen.getByText(/Rua das Acácias/)).toBeInTheDocument();
  expect(screen.getByTestId("order-details")).toHaveTextContent("Tamanho");
});

test("cliente possui informações e histórico", async () => {
  render(<ManagementPage type="customers" />);
  await screen.findByText("Marina Costa");
  await userEvent.click(screen.getByRole("button", { name: /visualizar Marina Costa/i }));
  expect(await screen.findByTestId("customer-details")).toHaveTextContent("Histórico de pedidos");
  expect(screen.getByText("ART-1048")).toBeInTheDocument();
  expect(screen.getAllByText(/Tam\./)).toHaveLength(8);
});

test("estoque permite editar quantidades por tamanho", async () => {
  render(<ManagementPage type="inventory" />);
  await screen.findByText("Camiseta Artemis Washed");
  await userEvent.click(screen.getByRole("button", { name: /editar Camiseta Artemis Washed/i }));
  expect(await screen.findByLabelText("Quantidade tamanho PP")).toBeInTheDocument();
  expect(screen.getByLabelText("Quantidade tamanho G2")).toBeInTheDocument();
  expect(screen.getByText(/Total em estoque:/)).toBeInTheDocument();
});

test("Snackbar apresenta notificações globais", () => {
  useAppStore.setState({
    user: { name: "Kamilly Araújo", email: "admin@arthems.com", role: "Admin", initials: "KM" },
    notifications: ["Registro salvo com sucesso."],
  });
  render(
    <MemoryRouter>
      <AppLayout />
    </MemoryRouter>,
  );
  expect(screen.getByText("Registro salvo com sucesso.")).toBeInTheDocument();
});

test("configurações aplicam tema e modo compacto", async () => {
  useAppStore.setState({ theme: "dark", preferences: { compactMode: false, emailReports: true, defaultPeriod: "30" } });
  render(
    <MemoryRouter>
      <SettingsPage />
    </MemoryRouter>,
  );
  await userEvent.click(screen.getByRole("button", { name: /claro/i }));
  expect(useAppStore.getState().theme).toBe("light");
  await userEvent.click(screen.getByRole("checkbox", { name: /modo compacto/i }));
  expect(useAppStore.getState().preferences.compactMode).toBe(true);
});
