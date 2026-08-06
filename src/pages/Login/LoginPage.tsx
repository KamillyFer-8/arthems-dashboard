import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input } from "../../components/ui";
import { useAppStore } from "../../store/useAppStore";
import styles from "./LoginPage.module.css";
export function LoginPage() {
  const [email, setEmail] = useState("admin@arthems.com");
  const [password, setPassword] = useState("arthems123");
  const [error, setError] = useState("");
  const login = useAppStore((s) => s.login);
  const navigate = useNavigate();
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email || password.length < 6) {
      setError("Preencha um e-mail e uma senha com pelo menos 6 caracteres.");
      return;
    }
    login(email);
    navigate("/dashboard");
  };
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.brandLockup}>
          <img src="/brand/arthems-symbol.webp" alt="" />
          <img src="/brand/arthems-wordmark.webp" alt="ARTHEMS" />
        </div>
        <p>PAINEL ADMINISTRATIVO</p>
        <h1>Gestão com a mesma elegância da sua marca.</h1>
        <span>Vendas, clientes e operação reunidos em uma experiência clara.</span>
      </section>
      <form onSubmit={submit} className={styles.form}>
        <p>ACESSO ADMINISTRATIVO</p>
        <h2>Bem-vinda de volta</h2>
        <span>Entre para acompanhar a ARTHEMS.</span>
        <label>
          E-mail
          <Input
            aria-label="E-mail"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label>
          Senha
          <Input
            aria-label="Senha"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error && <div role="alert">{error}</div>}
        <Button type="submit">Entrar no dashboard</Button>
        <nav className={styles.links} aria-label="Opções de acesso">
          <Link to="/esqueci-senha">Esqueci minha senha</Link>
          <Link to="/cadastro">Criar uma conta</Link>
        </nav>
        <small>Dados demonstrativos para portfólio.</small>
      </form>
    </main>
  );
}
