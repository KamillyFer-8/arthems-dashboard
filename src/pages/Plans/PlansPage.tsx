import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { Button } from "../../components/ui";
import { useAppStore } from "../../store/useAppStore";
import styles from "./PlansPage.module.css";

const plans = [
  {
    name: "Essencial",
    price: "Grátis",
    icon: Zap,
    features: ["Visão geral de vendas", "Cadastro de produtos", "Gestão de pedidos"],
  },
  {
    name: "Pro",
    price: "R$ 49/mês",
    icon: Crown,
    featured: true,
    features: [
      "Todos os recursos Essencial",
      "Relatórios avançados",
      "Cupons e automações",
      "Suporte prioritário",
    ],
  },
  {
    name: "Ateliê",
    price: "R$ 99/mês",
    icon: Sparkles,
    features: [
      "Todos os recursos Pro",
      "Equipe ilimitada",
      "Integrações personalizadas",
      "Consultoria mensal",
    ],
  },
];

export function PlansPage() {
  const notify = useAppStore((state) => state.notify);
  return (
    <section className={styles.page}>
      <header>
        <p>ARTHEMS PRO</p>
        <h1>Um plano para cada fase da sua marca.</h1>
        <span>Escolha os recursos que acompanham o ritmo da sua operação.</span>
      </header>
      <div className={styles.grid}>
        {plans.map(({ name, price, icon: Icon, features, featured }) => (
          <article key={name} className={featured ? styles.featured : ""}>
            {featured && <b>MAIS ESCOLHIDO</b>}
            <Icon />
            <h2>{name}</h2>
            <strong>{price}</strong>
            <ul>
              {features.map((feature) => (
                <li key={feature}>
                  <Check /> {feature}
                </li>
              ))}
            </ul>
            <Button onClick={() => notify(`Plano ${name} selecionado.`)}>
              {name === "Essencial" ? "Plano atual" : "Escolher plano"}
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
