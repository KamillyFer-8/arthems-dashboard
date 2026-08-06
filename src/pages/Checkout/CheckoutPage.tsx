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
            <h3>Dados de cobrança</h3>
            <label>
              CPF
              <Input
                aria-label="CPF"
                inputMode="numeric"
                autoComplete="off"
                placeholder="000.000.000-00"
                pattern="[0-9.\-]{11,14}"
                maxLength={14}
                required
              />
            </label>
            <div>
              <label>
                CEP
                <Input
                  aria-label="CEP"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="00000-000"
                  pattern="[0-9\-]{8,9}"
                  maxLength={9}
                  required
                />
              </label>
              <label>
                Estado
                <Input
                  aria-label="Estado"
                  autoComplete="address-level1"
                  placeholder="UF"
                  maxLength={2}
                  required
                />
              </label>
            </div>
            <label>
              Endereço
              <Input
                aria-label="Endereço"
                autoComplete="street-address"
                placeholder="Rua ou avenida"
                required
              />
            </label>
            <div>
              <label>
                Número
                <Input aria-label="Número" inputMode="numeric" placeholder="123" required />
              </label>
              <label>
                Complemento
                <Input aria-label="Complemento" placeholder="Apto., bloco..." />
              </label>
            </div>
            <div>
              <label>
                Bairro
                <Input aria-label="Bairro" autoComplete="address-level3" required />
              </label>
              <label>
                Cidade
                <Input aria-label="Cidade" autoComplete="address-level2" required />
              </label>
            </div>
            <h3>Dados do cartão</h3>
            <label>
              Nome no cartão
              <Input autoComplete="cc-name" required />
            </label>
            <label>
              Número do cartão
              <Input
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="0000 0000 0000 0000"
                required
              />
            </label>
            <div>
              <label>
                Validade
                <Input autoComplete="cc-exp" placeholder="MM/AA" required />
              </label>
              <label>
                CVV
                <Input inputMode="numeric" autoComplete="cc-csc" placeholder="000" required />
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
