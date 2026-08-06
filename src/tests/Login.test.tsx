import { render,screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { LoginPage } from "../pages/Login/LoginPage";
import { useAppStore } from "../store/useAppStore";
test("realiza login e atualiza o usuário autenticado",async()=>{useAppStore.setState({user:null});render(<MemoryRouter><LoginPage/></MemoryRouter>);await userEvent.click(screen.getByRole("button",{name:/entrar/i}));expect(useAppStore.getState().user?.email).toBe("admin@arthems.com")});
