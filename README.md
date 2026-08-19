# ARTHEMS Dashboard

Dashboard administrativo moderno e responsivo para gerenciamento da operação da marca ARTHEMS. O projeto reúne vendas, pedidos, clientes, produtos, estoque por tamanho, cupons, configurações e contratação de planos em uma interface autoral com estética dark, efeito de vidro e identidade visual da marca.

> Projeto demonstrativo de portfólio desenvolvido com React moderno, TypeScript, arquitetura em camadas, estado global, serviços REST simulados e testes automatizados.

## Demonstração

- Produção: [arthems-dashboard.vercel.app](https://arthems-dashboard.vercel.app)
- Login demonstrativo: `admin@arthems.com`
- Senha demonstrativa: `arthems123`

## Prévia da interface

### Dashboard

![Dashboard administrativo da ARTHEMS](docs/screenshots/dashboard.png)

### Login

![Página de login da ARTHEMS](docs/screenshots/login.png)

<details>
<summary><strong>Produtos</strong></summary>

![Gerenciamento de produtos da ARTHEMS](docs/screenshots/produtos.png)

</details>

<details>
<summary><strong>Pedidos</strong></summary>

![Gerenciamento de pedidos da ARTHEMS](docs/screenshots/pedidos.png)

</details>

<details>
<summary><strong>Clientes</strong></summary>

![Gerenciamento de clientes da ARTHEMS](docs/screenshots/clientes.png)

</details>

<details>
<summary><strong>Estoque</strong></summary>

![Gerenciamento de estoque da ARTHEMS](docs/screenshots/estoque.png)

</details>

<details>
<summary><strong>Cupons</strong></summary>

![Gerenciamento de cupons da ARTHEMS](docs/screenshots/cupons.png)

</details>

<details>
<summary><strong>Planos</strong></summary>

![Página de planos da ARTHEMS](docs/screenshots/planos.png)

</details>

## Objetivos

- Demonstrar domínio de React, TypeScript e arquitetura Front-End.
- Construir uma experiência administrativa consistente em desktop, tablet e mobile.
- Separar interface, regras de apresentação, estado e comunicação com dados.
- Criar componentes reutilizáveis e fluxos completos de gestão.
- Aplicar testes, lint, formatação e versionamento semântico.
- Preparar a aplicação para integração futura com uma API REST real.

## Tecnologias

### Base

- **React 19** — construção da interface por componentes.
- **TypeScript** — tipagem das entidades, serviços, estado e propriedades.
- **Vite** — ambiente de desenvolvimento e build de produção.
- **React Router DOM** — rotas públicas, protegidas, aninhadas e página 404.

### Interface

- **Material UI** — DataGrid, Drawer, Dialog, Menu, Snackbar, Pagination, Tooltip, Skeleton e CircularProgress.
- **CSS Modules** — identidade visual própria, responsividade e isolamento de estilos.
- **Lucide React** — iconografia consistente.
- **Recharts** — gráficos responsivos de receita, pedidos, produtos e estoque.
- **Lato** — textos, números e informações operacionais.
- **Oswald** — títulos e hierarquia editorial.

### Estado e dados

- **Zustand** — usuário autenticado, sidebar, busca, notificações, tema e preferências.
- **Axios** — cliente HTTP e camada de serviços desacoplada da interface.
- **Adapter mockado** — simula operações REST enquanto não há backend definitivo.

### Qualidade

- **Jest** — execução da suíte de testes.
- **React Testing Library** — testes orientados ao comportamento do usuário.
- **Testing Library User Event** — simulação realista de interações.
- **ESLint** — análise estática de TypeScript e regras de Hooks.
- **Prettier** — padronização automática do código.

## Funcionalidades

### Autenticação e conta

- Login demonstrativo com rota protegida.
- Cadastro de conta.
- Recuperação e troca de senha.
- Menu de perfil e encerramento de sessão.

### Dashboard

- Receita registrada, total de pedidos, ticket médio e produtos vendidos.
- Receita mensal calculada a partir do histórico real de pedidos mockados.
- Pedidos por dia da semana.
- Produtos mais vendidos.
- Distribuição de estoque normal, baixo e esgotado.
- Alertas de reposição por produto e tamanho.
- Últimos pedidos em DataGrid.

### Produtos

- Listagem visual e tabular.
- Busca, filtros e paginação.
- Cadastro, edição e exclusão.
- Imagens de frente e costas.
- Preço, cor, SKU e disponibilidade.
- Grade PP, P, M, G, GG, G1 e G2.

### Pedidos

- Busca, filtro por status e paginação.
- Visualização de cliente, produto, tamanho, data, pagamento, endereço e total.
- Atualização de status.

### Clientes

- Cadastro e busca.
- Informações de contato.
- Total investido.
- Histórico completo de pedidos por cliente.

### Estoque

- Quantidade independente para cada tamanho de cada produto.
- Total calculado automaticamente pela soma da grade.
- Identificação de estoque baixo e itens esgotados.
- Alertas específicos de reposição no dashboard.

### Cupons, planos e configurações

- Cadastro, ativação, desativação e exclusão de cupons.
- Página de planos e fluxo de contratação.
- Formulário de contratação com CPF, endereço e dados de pagamento.
- Tema claro/escuro, modo compacto e preferências do dashboard.
- Central de ajuda e página 404.

## Arquitetura

```text
src/
├── assets/        # referências e documentação de ativos
├── components/    # componentes reutilizáveis de interface
├── contexts/      # contexto de tema
├── hooks/         # hooks compartilhados
├── layouts/       # estrutura do painel e navegação
├── pages/         # páginas organizadas por domínio
├── services/      # cliente Axios, adapter e serviços REST
├── store/         # estado global Zustand
├── styles/        # estilos globais e tokens visuais
├── tests/         # testes automatizados
├── types/         # contratos e entidades TypeScript
└── utils/         # funções utilitárias
```

### Fluxo de dados

```text
Página/Componente → Serviço do domínio → Axios → Adapter mockado → Dados tipados
                 ↘ Zustand para estado global e preferências ↗
```

Toda comunicação de produtos, pedidos, clientes e cupons passa por `src/services`. Para conectar um backend real, o adapter mockado pode ser removido e a `baseURL` do Axios configurada sem reescrever as páginas.

## Componentes reutilizáveis

- Button
- Input
- Modal
- Table
- Card
- StatCard
- ChartCard
- SearchBar
- Pagination
- Badge
- EmptyState
- Loading
- Skeleton
- IconButton

## Gerenciamento de estado

O Zustand centraliza:

- usuário autenticado;
- abertura da sidebar mobile;
- busca global;
- notificações exibidas por Snackbar;
- tema claro/escuro;
- modo compacto;
- período padrão e preferências do dashboard.

Essa abordagem reduz prop drilling e mantém ações globais acessíveis em qualquer rota.

## Testes automatizados

A suíte utiliza Jest, JSDOM e React Testing Library. Atualmente existem **8 suítes e 18 testes**, cobrindo:

- login válido e validação do formulário;
- sidebar, navegação e identidade da marca;
- renderização do dashboard, métricas e gráficos;
- cards e componentes reutilizáveis;
- busca e filtros de status;
- paginação;
- detalhes de pedidos e histórico de clientes;
- edição de estoque por tamanho;
- modais;
- Snackbar e notificações globais;
- preferências e estado global Zustand;
- operações CRUD através da camada Axios.

Os testes verificam comportamento e resultado visível, evitando dependência excessiva da implementação interna.

```bash
npm test
```

Para executar em modo de observação:

```bash
npm run test:watch
```

## Acessibilidade

- HTML semântico.
- Labels associadas aos campos.
- Nomes acessíveis em botões e ações.
- Navegação por teclado.
- Estados de foco visíveis.
- Contraste adequado ao tema escuro.
- Mensagens de erro com `role="alert"`.
- Estados de carregamento identificáveis por tecnologias assistivas.

## Responsividade

- **Desktop:** sidebar fixa, grids amplos e tabelas completas.
- **Tablet:** redução de colunas e reorganização dos cards.
- **Mobile:** Drawer para navegação, formulários empilhados e componentes fluidos.

## Metodologia

O desenvolvimento foi organizado com uma abordagem inspirada em **Scrum**:

```text
Backlog → To Do → In Progress → Review → Done
```

### Sprints

1. Estrutura, layout, login, sidebar e header.
2. Dashboard, cards, métricas e gráficos.
3. Produtos e pedidos.
4. Clientes, estoque e cupons.
5. Testes, acessibilidade, responsividade, refatoração e deploy.

O backlog e o modelo de GitHub Projects estão documentados em [`docs/SCRUM.md`](docs/SCRUM.md).

## Versionamento

O histórico segue **Conventional Commits**:

```text
feat: adiciona uma nova funcionalidade
fix: corrige um comportamento
test: adiciona ou ajusta testes
refactor: reorganiza código sem alterar comportamento
style: ajusta apresentação ou formatação
docs: atualiza documentação
```

## Executando localmente

### Pré-requisitos

- Node.js 20 ou superior.
- npm 10 ou superior.

### Instalação

```bash
git clone <url-do-repositorio>
cd arthems-dashboard
npm install
npm run dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | inicia o servidor de desenvolvimento |
| `npm run build` | valida tipos e gera o build completo |
| `npm run build:vercel` | gera o build otimizado para a Vercel |
| `npm run preview` | visualiza localmente o build de produção |
| `npm test` | executa todos os testes |
| `npm run test:watch` | executa testes em modo watch |
| `npm run lint` | executa o ESLint sem aceitar warnings |
| `npm run format` | formata o projeto com Prettier |
| `npm run format:check` | verifica a formatação sem alterar arquivos |

## Pipeline de qualidade

Cada push e pull request para `main` executa:

1. instalação reproduzível com `npm ci`;
2. verificação de formatação;
3. análise estática com ESLint;
4. 18 testes automatizados;
5. build de produção.

## Deploy

O projeto está configurado para deploy como SPA na Vercel:

- Framework: Vite.
- Build command: `npm run build:vercel`.
- Output directory: `dist`.
- Rewrite de todas as rotas para `index.html`, permitindo atualizar páginas internas sem erro 404.

## Próximos passos

- Integrar backend REST definitivo.
- Persistir dados em banco de dados.
- Implementar autenticação real com controle de sessão.
- Adicionar testes end-to-end.
- Incluir auditoria e exportação de relatórios.

## Desenvolvimento assistido por IA

O Arthems Dashboard foi desenvolvido por **Kamilly Araújo** com a assistência do **OpenAI Codex** como ferramenta de apoio à implementação, revisão e documentação.

As decisões de produto e arquitetura, a análise do código, a validação dos resultados e a aprovação final das alterações foram realizadas pela autora, que permanece responsável pelo projeto e por sua evolução.

## Autora

Desenvolvido por **Kamilly Araújo** como projeto de portfólio Front-End.
