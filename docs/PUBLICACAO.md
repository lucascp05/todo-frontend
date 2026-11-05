# Publicar na Vercel com PostgreSQL Neon

## Publicacao realizada

- Site: https://taskmanager-pro-three.vercel.app
- API: https://taskmanager-pro-api.vercel.app
- Conta Vercel: `lucascpdev`, plano Hobby.
- Banco: `taskmanager-pro-db`, Neon `free_v3`, regiao Sao Paulo (`gru1`).
- Projetos vinculados localmente nas respectivas pastas via `.vercel` (ignorado pelo Git).
- `DATABASE_URL` foi conectado pela integracao Neon, sem copiar a senha para o codigo.
- `DB_SYNCHRONIZE` foi desabilitado apos criar as tabelas iniciais.

Para atualizar, execute `npx.cmd vercel --prod` dentro da pasta do projeto alterado, com a conta autenticada. A conexao automatica com os repositorios GitHub nao foi concluida; a publicacao atual foi enviada diretamente pela CLI.

O endereco publico funciona com o computador desligado. O quadro e compartilhado e nao possui login.

Use Vercel Hobby e Neon Free. Nao ative testes de planos pagos ou upgrades.

## Banco

Crie um projeto no plano Free em https://console.neon.tech e copie a string de conexao com pool e SSL. Cadastre-a somente como variavel de ambiente no backend da Vercel, nunca no frontend ou no Git.

## API

Crie um projeto Vercel usando a pasta `todo-backend`. A Vercel reconhece NestJS pelo `src/main.ts`. Configure:

- `DATABASE_URL`: conexao do Neon.
- `FRONTEND_ORIGINS`: URL exata do frontend, sem barra final. Separe multiplas origens por virgula.
- `DB_SYNCHRONIZE=true`: apenas para criar as tabelas no banco novo no primeiro deploy. Depois da inicializacao, configure `false` e publique novamente. Futuras alteracoes de estrutura exigem migrations.

## Frontend

Crie outro projeto Vercel usando `todo-frontend`, preset Vite, build `npm run build` e saida `dist`. Configure `VITE_API_URL` com a URL HTTPS da API, sem `/api` no final. Publique e use a URL resultante em `FRONTEND_ORIGINS` no backend. Republique o backend apos ajustar a origem.

O proxy `/api` do Vite atende apenas o desenvolvimento local; em producao o frontend usa `VITE_API_URL`. Alterar essa variavel exige um novo build do frontend.

## Verificar

Abra o site pelo celular fora do Wi-Fi local. Crie uma tarefa, recarregue, edite, mova para concluida e exclua a tarefa de teste. Confira se as alteracoes persistem depois de recarregar.

O banco publicado comeca vazio. As tarefas do Docker local nao sao transferidas automaticamente. O quadro atual e compartilhado por todos que acessam: ainda nao possui login nem separacao por usuario.

Referencias: https://vercel.com/docs/frameworks/backend/nestjs e https://neon.com/pricing.
