import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";

test("sidebar apresenta todas as áreas de gestão", () => {
  render(
    <MemoryRouter>
      <AppLayout />
    </MemoryRouter>,
  );
  expect(screen.getByText("Produtos")).toBeInTheDocument();
  expect(screen.getByText("Pedidos")).toBeInTheDocument();
  expect(screen.getByText("Configurações")).toBeInTheDocument();
});

test("sidebar usa somente o wordmark compacto da ARTHEMS", () => {
  const { container } = render(
    <MemoryRouter>
      <AppLayout />
    </MemoryRouter>,
  );
  expect(screen.getByAltText("ARTHEMS")).toBeInTheDocument();
  expect(container.querySelector('img[src="/brand/arthems-symbol.webp"]')).not.toBeInTheDocument();
});
