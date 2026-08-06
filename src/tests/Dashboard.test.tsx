import { render,screen } from "@testing-library/react";
import { DashboardPage } from "../pages/Dashboard/DashboardPage";
test("dashboard renderiza cards e todos os gráficos",()=>{render(<DashboardPage/>);expect(screen.getByText("Receita do mês")).toBeInTheDocument();expect(screen.getByText("Receita mensal")).toBeInTheDocument();expect(screen.getByText("Pedidos por período")).toBeInTheDocument();expect(screen.getByText("Produtos mais vendidos")).toBeInTheDocument();expect(screen.getByText("Vendas por categoria")).toBeInTheDocument()});
