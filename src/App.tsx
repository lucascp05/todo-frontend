import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  Plus,
  Search,
  Sparkles,
  Download,
  LayoutDashboard,
  RefreshCw,
} from "lucide-react";
import { KanbanColumn } from "./components/KanbanColumn";
import { CreateTaskModal } from "./components/CreateTaskModal";
import type { Task } from "./types/task";
import api from "./services/api";
import "./App.css";
const columns = [
  { status: "todo", title: "A fazer", color: "bg-rose-400" },
  { status: "doing", title: "Em andamento", color: "bg-amber-400" },
  { status: "done", title: "Concluídas", color: "bg-emerald-400" },
];
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [focus, setFocus] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor),
  );
  async function fetchTasks() {
    setLoading(true);
    try {
      const res = await api.get<Task[]>("/tasks");
      setTasks(res.data);
      setError(false);
    } catch {
      setError(true);
      toast.error("Não foi possível carregar as tarefas.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    const controller = new AbortController();
    api
      .get<Task[]>("/tasks", { signal: controller.signal })
      .then((res) => setTasks(res.data))
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);
  async function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || !columns.some((c) => c.status === over.id)) return;
    const task = tasks.find((t) => t.id === active.id);
    if (!task || task.status === over.id) return;
    try {
      await api.patch("/tasks/" + task.id, { status: over.id });
      toast.success(
        over.id === "done" ? "Mais uma conquista! ✨" : "Tarefa movida!",
      );
      await fetchTasks();
    } catch {
      toast.error("Não foi possível mover a tarefa.");
    }
  }
  const done = tasks.filter((t) => t.status === "done").length;
  const doing = tasks.filter((t) => t.status === "doing").length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const visible = tasks
    .filter((t) =>
      normalize(t.title + " " + (t.description ?? "")).includes(
        normalize(query),
      ),
    )
    .sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title, "pt-BR")
        : sort === "oldest"
          ? Date.parse(a.createdAt) - Date.parse(b.createdAt)
          : Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
  const next = [...tasks]
    .filter((t) => t.status !== "done")
    .sort(
      (a, b) =>
        Number(b.status === "doing") - Number(a.status === "doing") ||
        Date.parse(a.createdAt) - Date.parse(b.createdAt),
    )[0];
  function exportTasks() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "tarefas.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Tarefas exportadas!");
  }
  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <Toaster position="top-center" />
      <main className="workspace">
        <header className="topbar">
          <div className="brand">
            <span className="brand-icon">
              <LayoutDashboard size={22} />
            </span>
            TaskManager <b>PRO</b>
          </div>
          <span className="workspace-tag">Seu espaço de conquistas</span>
        </header>
        <section className="page-heading">
          <div>
            <p className="eyebrow">UM PASSO DE CADA VEZ</p>
            <h1>
              Organize ideias.
              <br />
              <span>Faça acontecer.</span>
            </h1>
            <p className="muted">
              Menos ruído, mais espaço para o que importa.
            </p>
          </div>
          <button className="primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={19} />
            Nova tarefa
          </button>
        </section>
        <section className="overview" aria-label="Resumo das tarefas">
          <div className="stat">
            <span>Total de tarefas</span>
            <strong>{tasks.length.toString().padStart(2, "0")}</strong>
          </div>
          <div className="stat">
            <span>Em movimento</span>
            <strong className="amber">
              {doing.toString().padStart(2, "0")}
            </strong>
          </div>
          <div className="stat">
            <span>Conquistas</span>
            <strong className="green">
              {done.toString().padStart(2, "0")}
            </strong>
          </div>
          <div className="progress-stat">
            <div>
              <span>Seu progresso</span>
              <strong>{progress}%</strong>
            </div>
            <progress
              value={progress}
              max={100}
              aria-label="Progresso das tarefas"
            />
            <small>
              {progress === 100
                ? "Tudo concluído. Celebre suas conquistas!"
                : "Cada tarefa concluída é um passo à frente."}
            </small>
          </div>
        </section>
        <section className={"focus-banner " + (focus ? "active" : "")}>
          <Sparkles size={24} />
          <div>
            <strong>
              {focus ? "Uma coisa de cada vez" : "Encontre seu próximo passo"}
            </strong>
            <p>
              {focus
                ? next
                  ? "Seu foco agora: " + next.title
                  : "Tudo em dia! Que tal começar uma nova ideia?"
                : "Dê atenção à tarefa mais antiga em andamento. Se não houver, comece pela pendência mais antiga."}
            </p>
          </div>
          <button
            className="secondary"
            aria-pressed={focus}
            onClick={() => setFocus(!focus)}
          >
            {focus ? "Sair do foco" : "Modo foco"}
          </button>
        </section>
        <section className="toolbar" aria-label="Filtros do quadro">
          <label className="search">
            <Search size={18} />
            <input
              aria-label="Buscar tarefas"
              placeholder="Buscar uma tarefa ou ideia..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select
            aria-label="Filtrar por status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">Todos os status</option>
            {columns.map((c) => (
              <option key={c.status} value={c.status}>
                {c.title}
              </option>
            ))}
          </select>
          <select
            aria-label="Ordenar tarefas"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Mais recentes</option>
            <option value="oldest">Mais antigas</option>
            <option value="title">Título: A → Z</option>
          </select>
          <button
            className="icon-button"
            aria-label="Atualizar tarefas"
            disabled={loading}
            onClick={fetchTasks}
          >
            <RefreshCw size={18} />
          </button>
          <button
            className="icon-button"
            aria-label="Exportar tarefas em JSON"
            onClick={exportTasks}
          >
            <Download size={18} />
          </button>
        </section>
        <div className="board-heading">
          <h2>Meu quadro</h2>
          <span>
            {loading
              ? "Atualizando..."
              : tasks.length + " tarefas · no seu ritmo"}
          </span>
        </div>
        {error ? (
          <div className="notice" role="alert">
            Não conseguimos conectar ao servidor.
            <button className="secondary" onClick={fetchTasks}>
              Tentar novamente
            </button>
          </div>
        ) : loading && !tasks.length ? (
          <p className="notice" role="status">
            Preparando seu espaço...
          </p>
        ) : focus ? (
          <section className="focus-board">
            {next ? (
              <KanbanColumn
                title="Sua próxima conquista"
                tasks={[next]}
                color="bg-purple-400"
                status={next.status}
                onDelete={fetchTasks}
                onUpdate={fetchTasks}
              />
            ) : (
              <div className="notice">
                Nenhuma tarefa pendente. Você está em dia! ✨
              </div>
            )}
          </section>
        ) : (
          <section className="kanban-board">
            {columns
              .filter((c) => filter === "all" || c.status === filter)
              .map((c) => (
                <KanbanColumn
                  key={c.status}
                  {...c}
                  tasks={visible.filter((t) => t.status === c.status)}
                  onDelete={fetchTasks}
                  onUpdate={fetchTasks}
                />
              ))}
          </section>
        )}
        <footer className="board-footer">
          Pequenos passos. Grandes resultados.
          <span>Arraste pelo ícone do cartão ou escolha um status.</span>
        </footer>
        <CreateTaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onTaskCreated={fetchTasks}
        />
      </main>
    </DndContext>
  );
}
