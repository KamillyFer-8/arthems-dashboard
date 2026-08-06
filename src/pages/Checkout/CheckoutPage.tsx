import { CreditCard, LockKeyhole } from "lucide-react";
import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Input } from "../../components/ui";
import { useAppStore } from "../../store/useAppStore";
import styles from "./CheckoutPage.module.css";

export function CheckoutPage() {
  const [completed, setCompleted] = useState(false);
  const notify = useAppStore((state) => state.notify);
  const navigate = useNavigate();
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setCompleted(true);
    notify("Plano Pro contratado com sucesso.");
  };
  if (completed)
    return (
      <section className={styles.success}>
        <LockKeyhole />
        <h1>Plano Pro ativado.</h1>
        <p>Os novos recursos já estão disponíveis na sua conta.</p>
        <Button onClick={() => navigate("/dashboard")}>Voltar ao dashboard</Button>
      </section>
    );
  return (
    <section className={styles.page}>
      <header>
        <p>ASSINATURA</p>
        <h1>Finalizar contratação</h1>
        <span>Revise o plano e informe os dados de pagamento.</span>
      </header>
      <div className={styles.layout}>
        <Card className={styles.summary}>
          <b>PLANO SELECIONADO</b>
          <h2>ARTHEMS Pro</h2>
          <strong>
            R$ 49 <small>/mês</small>
          </strong>
          <ul>
            <li>Relatórios avançados</li>
            <li>Cupons e automações</li>
            <li>Suporte prioritário</li>
          </ul>
        </Card>
        <Card className={styles.payment}>
          <h2>
            <CreditCard /> Pagamento
          </h2>
          <form onSubmit={submit}>
            <label>
              Nome no cartão
              <Input required />
            </label>
            <label>
              Número do cartão
              <Input inputMode="numeric" placeholder="0000 0000 0000 0000" required />
            </label>
            <div>
              <label>
                Validade
                <Input placeholder="MM/AA" required />
              </label>
              <label>
                CVV
                <Input inputMode="numeric" placeholder="000" required />
              </label>
            </div>
            <Button type="submit">Confirmar assinatura</Button>
          </form>
          <p>
            <LockKeyhole /> Ambiente demonstrativo: nenhum pagamento real será processado.
          </p>
        </Card>
      </div>
    </section>
  );
}
