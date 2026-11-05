# TaskManager Pro — Frontend

Quadro Kanban com React, TypeScript e Vite: criação, edição e exclusão de tarefas, arrastar cartões, busca, filtros, ordenação, modo foco, progresso e exportação em JSON.

## Desenvolvimento

Requer Node.js compatível com as dependências e o [backend](https://github.com/lucascp05/todo-backend) em `http://127.0.0.1:3000`.

```bash
npm ci
npm run dev
```

Abra `http://localhost:5173`. O Vite encaminha `/api` para a API local. Para acessar pelo celular, use o endereço de rede exibido pelo Vite na mesma rede Wi-Fi.

## Configuração e publicação

Em produção, configure `VITE_API_URL` com a URL pública da API, sem `/api` no final. Consulte `.env.example`. Variáveis `VITE_` são públicas: nunca coloque senhas nelas.

O arquivo `vercel.json` configura o build e as rotas na Vercel. Cadastre a URL do frontend em `FRONTEND_ORIGINS` no backend. Alterar `VITE_API_URL` exige novo build.

```bash
npm run lint
npm run build
npm run preview
```

A interface é responsiva e inclui confirmação de exclusão. O quadro é compartilhado, sem autenticação ou separação por usuário. Credenciais, dependências e artefatos de build ficam fora do Git.
