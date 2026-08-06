import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Button, Input } from "../../components/ui";
import { useAppStore } from "../../store/useAppStore";
import styles from "./AccountPage.module.css";

type Mode = "register" | "forgot" | "password";

const content = {
  register: {
    eyebrow: "NOVA CONTA",
    title: "Crie seu acesso",
    description: "Comece a administrar sua operação ARTHEMS em poucos passos.",
    button: "Criar conta",
  },
  forgot: {
    eyebrow: "RECUPERAÇÃO",
    title: "Recupere sua senha",
    description: "Enviaremos as instruções de recuperação para o seu e-mail.",
    button: "Enviar instruções",
  },
  password: {
    eyebrow: "SEGURANÇA",
    title: "Troque sua senha",
    description: "Use uma senha nova com pelo menos 6 caracteres.",
    button: "Atualizar senha",
  },
} as const;

export function AccountPage({ mode }: { mode: Mode }) {
  const copy = content[mode];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const login = useAppStore((state) => state.login);
  const notify = useAppStore((state) => state.notify);
  const navigate = useNavigate();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email || (mode !== "forgot" && password.length < 6)) {
      setMessage("Preencha os campos corretamente. A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (mode !== "forgot" && password !== confirm) {
      setMessage("As senhas informadas não coincidem.");
      return;
    }
    if (mode === "register") {
      login(email);
      navigate("/dashboard");
      return;
    }
    if (mode === "password") {
      notify("Senha atualizada com sucesso.");
      navigate("/configuracoes");
      return;
    }
    setMessage("Instruções enviadas. Confira sua caixa de entrada.");
  };

  return (
    <main className={`${styles.page} ${mode === "password" ? styles.inside : ""}`}>
      <form className={styles.card} onSubmit={submit}>
        <span className={styles.icon}>
          <ShieldCheck />
        </span>
        <p>{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <div className={styles.description}>{copy.description}</div>
        {mode === "register" && (
          <label>
            Nome completo
            <Input value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
        )}
        <label>
          E-mail
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        {mode !== "forgot" && (
          <>
            <label>
              Nova senha
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <label>
              Confirmar senha
              <Input
                type="password"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                required
              />
            </label>
          </>
        )}
        {message && (
          <div className={styles.message} role="status">
            {message}
          </div>
        )}
        <Button type="submit">{copy.button}</Button>
        {mode !== "password" && <Link to="/login">Voltar para o login</Link>}
      </form>
    </main>
  );
}
