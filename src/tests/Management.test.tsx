import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ManagementPage } from "../pages/Management/ManagementPage";

test("produtos possuem busca, filtros e modal de cadastro", async () => {
  render(<ManagementPage type="products" />);
  await waitFor(() =>
    expect(screen.getAllByText("Camiseta Artemis Washed").length).toBeGreaterThan(0),
  );
  expect(screen.getByPlaceholderText(/buscar em produtos/i)).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: /adicionar novo/i }));
  expect(screen.getByRole("heading", { name: /novo registro/i })).toBeInTheDocument();
});
