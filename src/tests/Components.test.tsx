import { render,screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal, SearchBar, StatCard } from "../components/ui";
test("card exibe métrica",()=>{render(<StatCard label="Pedidos" value="384" note="Hoje" icon={<span>+</span>}/>);expect(screen.getByText("384")).toBeInTheDocument()});
test("busca dispara evento",async()=>{const change=jest.fn();render(<SearchBar value="" onChange={change}/>);await userEvent.type(screen.getByLabelText("Buscar"),"bolsa");expect(change).toHaveBeenCalled()});
test("modal renderiza conteúdo",()=>{render(<Modal open title="Novo produto" onClose={()=>{}}>Formulário</Modal>);expect(screen.getByRole("heading",{name:"Novo produto"})).toBeInTheDocument()});
