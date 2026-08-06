import { BookOpen, Mail, MessageCircle, Search } from "lucide-react";
import { useState } from "react";
import { Card, Input } from "../../components/ui";
import styles from "./HelpPage.module.css";

const articles = [
  [
    "Como cadastrar um produto?",
    "Acesse Produtos, selecione Adicionar novo e preencha as informações do item.",
  ],
  [
    "Como atualizar um pedido?",
    "Abra Pedidos, localize o registro e use a ação de edição para atualizar o status.",
  ],
  [
    "Onde acompanho o estoque?",
    "A página Estoque mostra as quantidades e destaca os itens com nível baixo.",
  ],
  ["Como trocar minha senha?", "Abra o menu do seu perfil e selecione Trocar senha."],
];

export function HelpPage() {
  const [query, setQuery] = useState("");
  const visible = articles.filter(([title, text]) =>
    `${title} ${text}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <section className={styles.page}>
      <header>
        <p>SUPORTE</p>
        <h1>Como podemos ajudar?</h1>
        <span>Encontre respostas rápidas para administrar sua conta.</span>
        <label>
          <Search />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar uma dúvida..."
          />
        </label>
      </header>
      <div className={styles.grid}>
        <Card className={styles.articles}>
          <h2>
            <BookOpen /> Perguntas frequentes
          </h2>
          {visible.map(([title, text]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{text}</p>
            </details>
          ))}
        </Card>
        <aside>
          <Card>
            <MessageCircle />
            <h2>Fale com o suporte</h2>
            <p>Atendimento de segunda a sexta, das 9h às 18h.</p>
            <a href="mailto:suporte@arthems.com">Iniciar atendimento</a>
          </Card>
          <Card>
            <Mail />
            <h2>Contato por e-mail</h2>
            <p>Responderemos em até um dia útil.</p>
            <a href="mailto:suporte@arthems.com">suporte@arthems.com</a>
          </Card>
        </aside>
      </div>
    </section>
  );
}
