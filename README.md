# TaskBoard — Todo Frontend

Quadro Kanban para organizar tarefas em três colunas: **Pendências**, **Fazendo** e **Feito**. A interface consome a API REST do [todo-backend](https://github.com/lucascp05/todo-backend), feita em NestJS.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

## Funcionalidades

- Criar tarefas em um modal, com envio pela tecla **Enter**
- Editar e excluir tarefas
- Mover tarefas entre colunas com **arrastar e soltar**; a mudança de status é enviada à API com `PATCH /tasks/:id`
- Barra de progresso com o total de tarefas concluídas
- Animações nas colunas e nos cards e notificações de sucesso e erro

## Tecnologias

| Camada | Ferramentas |
| --- | --- |
| Interface | React 19, TypeScript, Vite |
| Estilo | Tailwind CSS, Framer Motion, Lucide React |
| Arrastar e soltar | dnd-kit (`core`, `sortable`) |
| Comunicação com a API | Axios |
| Notificações | react-hot-toast |
| Qualidade | ESLint, typescript-eslint |

## Estrutura

```
src/
├── components/
│   ├── CreateTaskModal.tsx   # formulário de criação
│   ├── KanbanColumn.tsx      # coluna que recebe os cards arrastados
│   └── TaskCard.tsx          # card com edição e exclusão
├── services/api.ts           # instância do Axios apontando para a API
├── types/task.ts             # tipo Task e status 'todo' | 'doing' | 'done'
└── App.tsx                   # estado das tarefas, drag and drop e progresso
```

## Como executar

Requer Node.js 20 ou superior e o [todo-backend](https://github.com/lucascp05/todo-backend) rodando em `http://localhost:3000`.

```bash
git clone https://github.com/lucascp05/todo-frontend.git
cd todo-frontend
npm install
npm run dev
```

Abra o endereço exibido no terminal (por padrão `http://localhost:5173`).

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com recarregamento automático |
| `npm run build` | Verificação de tipos e build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Executa o ESLint |

## Próximos passos

- Ler a URL da API de uma variável de ambiente (`VITE_API_URL`)
- Migrar os estilos inline restantes para classes do Tailwind
- Adicionar testes de componentes com Vitest e Testing Library

---

Desenvolvido por [Lucas Assis da Costa Pereira](https://github.com/lucascp05).
