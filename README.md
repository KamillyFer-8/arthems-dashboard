# ARTHEMS Dashboard

Dashboard administrativo responsivo para gerenciamento de vendas, produtos, pedidos, clientes, estoque, cupons e preferências da marca ARTHEMS.

## Tecnologias

- React 19, TypeScript, Vite e React Router DOM
- Material UI e CSS Modules
- Zustand para estado global
- Axios com camada de serviços preparada para REST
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
