# ARTHEMS Dashboard

Dashboard administrativo responsivo para gerenciamento de vendas, produtos, pedidos, clientes, estoque, cupons e preferências da marca ARTHEMS.

## Tecnologias

- React 19, TypeScript, Vite e React Router DOM
- Material UI e CSS Modules
- Zustand para estado global
- Axios com camada de serviços REST para listagem, cadastro, atualização e exclusão
- Recharts para visualizações
- Jest e React Testing Library
- ESLint e Prettier

## Executar localmente

```bash
npm install
npm run dev
```

A aplicação será aberta em `http://localhost:3000`.

## Qualidade

```bash
npm run build
npm test
npm run lint
npm run format:check
```

## Estrutura

O código está organizado em `src/assets`, `components`, `contexts`, `hooks`, `layouts`, `pages`, `services`, `store`, `types`, `utils` e `tests`.

## Git

O projeto utiliza Conventional Commits. Exemplo: `feat: implement products CRUD`.

A organização de sprints e o fluxo do GitHub Projects estão documentados em `docs/SCRUM.md`.

## Funcionalidades verificadas

- Dashboard com métricas e cinco gráficos responsivos
- CRUD completo de produtos e cupons via Axios
- Pedidos com busca, filtros, paginação, detalhes e atualização de status
- Clientes com cadastro, busca, informações e histórico de pedidos
- Estoque com alertas e atualização de quantidade
- Tema claro/escuro, modo compacto e preferências persistidas com Zustand
- Componentes acessíveis, navegação por teclado e layout desktop/tablet/mobile
- Testes de login, navegação, gráficos, busca, filtros, paginação, modais, Snackbar, serviços e estado global
