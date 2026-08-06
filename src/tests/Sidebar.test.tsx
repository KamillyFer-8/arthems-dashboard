import { render,screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
test("sidebar apresenta todas as áreas de gestão",()=>{render(<MemoryRouter><AppLayout/></MemoryRouter>);expect(screen.getByText("Produtos")).toBeInTheDocument();expect(screen.getByText("Pedidos")).toBeInTheDocument();expect(screen.getByText("Configurações")).toBeInTheDocument()});
