import { render, screen } from "@testing-library/react";
import { DashboardPage } from "../pages/Dashboard/DashboardPage";

test("dashboard renderiza métricas calculadas e todos os gráficos", async () => {
  render(<DashboardPage />);
  expect(screen.getByText("Receita registrada")).toBeInTheDocument();
  expect(screen.getByText("Receita mensal")).toBeInTheDocument();
  expect(screen.getByText("Pedidos por período")).toBeInTheDocument();
  expect(screen.getByText("Produtos mais vendidos")).toBeInTheDocument();
  expect(screen.getByText("Vendas por categoria")).toBeInTheDocument();
  expect(await screen.findByText("R$ 3.550,70")).toBeInTheDocument();
  expect(screen.getAllByText("23")).toHaveLength(2);
  expect(screen.getByText("R$ 154,38")).toBeInTheDocument();
  expect(screen.getByLabelText("Resumo do estoque")).toHaveTextContent("207 un. · 94%");
  expect(screen.getByLabelText("Resumo do estoque")).toHaveTextContent("13 un. · 6%");
  expect(screen.getByText(/Abril a agosto · total R\$ 3\.550,70/)).toBeInTheDocument();
  expect(screen.getByLabelText("Resumo de vendas por categoria")).toHaveTextContent(
    "Coleção OficialR$ 2.350,40 · 66%",
  );
  expect(screen.getByLabelText("Resumo de vendas por categoria")).toHaveTextContent(
    "PremiumR$ 1.053,40 · 30%",
  );
});
